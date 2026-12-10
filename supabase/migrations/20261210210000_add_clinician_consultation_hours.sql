BEGIN;

ALTER TABLE public.clinician_profiles
  ADD COLUMN IF NOT EXISTS consultation_hours_enabled boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS consultation_hours text[] NOT NULL DEFAULT '{}'::text[];

ALTER TABLE public.clinician_profiles
  DROP CONSTRAINT IF EXISTS clinician_profiles_consultation_hours_limit_check;
ALTER TABLE public.clinician_profiles
  ADD CONSTRAINT clinician_profiles_consultation_hours_limit_check
  CHECK (cardinality(consultation_hours) <= 14);

COMMENT ON COLUMN public.clinician_profiles.consultation_hours_enabled IS
  'Controls display of this clinician''s own confirmed consultation hours on their profile page.';
COMMENT ON COLUMN public.clinician_profiles.consultation_hours IS
  'Owner-confirmed clinician-specific consultation hours; one human-readable entry per line.';

COMMIT;
