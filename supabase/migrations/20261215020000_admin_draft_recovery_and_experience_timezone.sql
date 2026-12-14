-- Secure, user-scoped autosave for authenticated clinic and clinician form drafts.
create table if not exists public.admin_form_drafts (
  owner_id uuid not null references auth.users(id) on delete cascade,
  draft_key text not null check (length(draft_key) between 1 and 180),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  updated_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '30 days'),
  primary key (owner_id, draft_key)
);

alter table public.admin_form_drafts enable row level security;
revoke all on public.admin_form_drafts from anon;
grant select, insert, update, delete on public.admin_form_drafts to authenticated;
grant all on public.admin_form_drafts to service_role;

drop policy if exists "Users manage only their own form drafts" on public.admin_form_drafts;
create policy "Users manage only their own form drafts"
  on public.admin_form_drafts
  for all
  to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

create index if not exists admin_form_drafts_expiry_idx
  on public.admin_form_drafts (expires_at);

-- CURRENT_DATE follows the database session timezone (UTC on this project).
-- Experience approval dates follow the clinic operating timezone.
create or replace function public.admin_save_experience_record(_actor_id uuid, p jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
  r public.professional_experience_records%rowtype;
  i uuid := nullif(p->>'id','')::uuid;
  approved boolean := coalesce((p->>'approved')::boolean,false);
  old_approved boolean := false;
begin
  perform public.internship_assert_admin(_actor_id);

  if i is not null then
    select * into r from public.professional_experience_records where id=i for update;
    if not found then raise exception 'experience record not found'; end if;
    old_approved := r.approved;
    if exists (
      select 1 from public.certificates
      where experience_record_id=i and status='issued'
    ) then
      raise exception 'revoke active certificate before correcting source';
    end if;
  end if;

  if approved and (
    not coalesce((p->>'verified')::boolean,false)
    or nullif(p->>'start_date','') is null
    or nullif(p->>'end_date','') is null
    or (p->>'end_date')::date > (now() at time zone 'Asia/Karachi')::date
  ) then
    raise exception 'verified approved experience requires valid dates';
  end if;

  insert into public.professional_experience_records(
    id,full_name,role,engagement_type,start_date,end_date,responsibilities,
    evidence_summary,verified,approved,approver_id,approval_at
  )
  values (
    coalesce(i,gen_random_uuid()),
    p->>'full_name',p->>'role',p->>'engagement_type',
    nullif(p->>'start_date','')::date,nullif(p->>'end_date','')::date,
    p->>'responsibilities',p->>'evidence_summary',
    coalesce((p->>'verified')::boolean,false),approved,
    case when approved then _actor_id end,
    case when approved then now() end
  )
  on conflict(id) do update set
    full_name=excluded.full_name,
    role=excluded.role,
    engagement_type=excluded.engagement_type,
    start_date=excluded.start_date,
    end_date=excluded.end_date,
    responsibilities=excluded.responsibilities,
    evidence_summary=excluded.evidence_summary,
    verified=excluded.verified,
    approved=excluded.approved,
    approver_id=excluded.approver_id,
    approval_at=excluded.approval_at
  returning * into r;

  if approved is distinct from old_approved then
    insert into public.internship_audit_events(
      operation,entity_id,actor_id,old_value,new_value
    ) values (
      'experience_approval',r.id,_actor_id,old_approved::text,approved::text
    );
  end if;
  return to_jsonb(r);
end
$function$;

-- Apply the same clinic-local date boundary when issuing experience letters.
-- Internship completion eligibility remains unchanged.
CREATE OR REPLACE FUNCTION public.admin_issue_internship_certificate(_actor_id uuid,p_type text,p_source_id uuid,p_signatory_name text,p_signatory_designation text,p_replacement_for uuid DEFAULT NULL,p_replacement_reason text DEFAULT NULL) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,extensions,pg_temp AS $$
DECLARE c public.certificates%ROWTYPE; old public.certificates%ROWTYPE; part public.internship_participants%ROWTYPE; prog public.internship_programs%ROWTYPE; exp public.professional_experience_records%ROWTYPE; snap jsonb; latest_id uuid;
BEGIN
  PERFORM public.internship_assert_admin(_actor_id);
  IF length(trim(coalesce(p_signatory_name,''))) NOT BETWEEN 1 AND 180 OR length(trim(coalesce(p_signatory_designation,''))) NOT BETWEEN 1 AND 180 THEN RAISE EXCEPTION 'configured signatory required'; END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended('certificate:'||p_type||':'||p_source_id::text,0));
  IF p_type='internship' THEN
    SELECT * INTO part FROM public.internship_participants WHERE id=p_source_id FOR UPDATE;
    SELECT * INTO prog FROM public.internship_programs WHERE id=part.program_id;
    IF part.id IS NULL OR part.completion_status<>'completed' OR NOT part.assessment_signed_off OR NOT part.completion_approved OR part.reviewer_id IS NULL OR part.completion_decision_at IS NULL OR part.attendance_percent IS NULL OR part.attendance_percent<prog.minimum_attendance OR part.start_date IS NULL OR part.end_date IS NULL OR part.end_date>CURRENT_DATE OR NOT EXISTS(SELECT 1 FROM public.internship_applications WHERE id=part.application_id AND status='completed') THEN RAISE EXCEPTION 'completion eligibility not met'; END IF;
    snap:=jsonb_build_object('recipient_name',part.full_name,'program_or_role',prog.title,'start_date',part.start_date,'end_date',part.end_date,'completion_criteria',prog.completion_criteria,'minimum_attendance',prog.minimum_attendance,'attendance_percent',part.attendance_percent,'reviewer_id',part.reviewer_id);
  ELSIF p_type='experience' THEN
    SELECT * INTO exp FROM public.professional_experience_records WHERE id=p_source_id FOR UPDATE;
    IF exp.id IS NULL OR NOT exp.verified OR NOT exp.approved OR exp.approver_id IS NULL OR exp.approval_at IS NULL OR exp.start_date IS NULL OR exp.end_date IS NULL OR exp.end_date>(now() at time zone 'Asia/Karachi')::date THEN RAISE EXCEPTION 'verified approved experience required'; END IF;
    snap:=jsonb_build_object('recipient_name',exp.full_name,'program_or_role',exp.role||' ('||exp.engagement_type||')','start_date',exp.start_date,'end_date',exp.end_date,'engagement_type',exp.engagement_type,'responsibilities',exp.responsibilities,'approver_id',exp.approver_id);
  ELSE RAISE EXCEPTION 'invalid certificate type'; END IF;
  IF EXISTS(SELECT 1 FROM public.certificates WHERE type=p_type AND source_id=p_source_id AND status='issued') THEN RAISE EXCEPTION 'active certificate already exists'; END IF;
  SELECT predecessor.id INTO latest_id FROM public.certificates predecessor WHERE predecessor.type=p_type AND predecessor.source_id=p_source_id AND NOT EXISTS(SELECT 1 FROM public.certificates successor WHERE successor.replacement_for=predecessor.id) ORDER BY predecessor.issued_at DESC LIMIT 1;
  IF latest_id IS NOT NULL THEN
    IF p_replacement_for IS NULL THEN RAISE EXCEPTION 'replacement requires revoked predecessor and reason'; END IF;
    SELECT * INTO old FROM public.certificates WHERE id=p_replacement_for FOR UPDATE;
    IF old.id IS NULL OR old.status<>'revoked' OR old.type<>p_type OR old.source_id<>p_source_id OR old.id<>latest_id OR length(trim(coalesce(p_replacement_reason,''))) NOT BETWEEN 3 AND 2000 THEN RAISE EXCEPTION 'replacement requires same-source revoked predecessor and reason'; END IF;
  ELSIF p_replacement_for IS NOT NULL THEN RAISE EXCEPTION 'replacement requires same-source revoked predecessor and reason'; END IF;
  snap:=snap||jsonb_build_object('issuer_id',_actor_id,'signatory_name',trim(p_signatory_name),'signatory_designation',trim(p_signatory_designation),'type',p_type,'issued_at',now());
  INSERT INTO public.certificates(certificate_number,verification_token,type,source_id,participant_id,experience_record_id,recipient_name,program_or_role,start_date,end_date,signatory_name,signatory_designation,replacement_for,snapshot)
  VALUES('PF-'||upper(encode(gen_random_bytes(10),'hex')),encode(gen_random_bytes(32),'hex'),p_type,p_source_id,CASE WHEN p_type='internship' THEN p_source_id END,CASE WHEN p_type='experience' THEN p_source_id END,snap->>'recipient_name',snap->>'program_or_role',(snap->>'start_date')::date,(snap->>'end_date')::date,trim(p_signatory_name),trim(p_signatory_designation),p_replacement_for,snap) RETURNING * INTO c;
  INSERT INTO public.certificate_events(certificate_id,event_type,actor_id,reason,snapshot) VALUES(c.id,'issued',_actor_id,p_replacement_reason,to_jsonb(c));
  IF p_replacement_for IS NOT NULL THEN
    INSERT INTO public.certificate_events(certificate_id,event_type,actor_id,reason,snapshot) VALUES(old.id,'replaced',_actor_id,p_replacement_reason,jsonb_build_object('replacement_id',c.id,'replacement_number',c.certificate_number)),(c.id,'replaced',_actor_id,p_replacement_reason,jsonb_build_object('predecessor_id',old.id,'predecessor_number',old.certificate_number));
  END IF;
  RETURN to_jsonb(c);
END $$;
