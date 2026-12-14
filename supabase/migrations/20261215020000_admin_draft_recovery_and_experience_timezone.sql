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
