# Clinician management backend contract

## Existing architecture stays intact

Public clinician content remains in `public.clinician_profiles`, separate from the auth-linked `public.profiles` table, staff roles, and accounts. Creating or publishing a public clinician does not create a login. This change does not modify existing RLS, grants, auth, storage, patient/request data, or medical-report behavior.

The existing clinician server actions, admin authorization, portrait-upload flow, and soft-unpublish behavior remain unchanged. No separate management system or email field is introduced.

## Service and CV fields

The additive migration extends the existing clinician table:

| Field          | Database contract                                                            | Application validation                                                         |
| -------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `service_mode` | `text NOT NULL DEFAULT 'clinic'`; CHECK allows only `clinic` / `online_only` | Same two values                                                                |
| `city`         | `text NOT NULL DEFAULT 'Multan'`                                             | Trimmed, nonempty, at most 160 characters; database also checks trimmed length |
| `experience`   | `text[] NOT NULL DEFAULT '{}'::text[]`                                       | At most 40 nonempty trimmed entries, each at most 500 characters               |
| `training`     | Same array contract                                                          | Same list limits                                                               |
| `research`     | Same array contract                                                          | Same list limits                                                               |

`qualifications` continues to hold education. `expertise` continues to hold grouped clinical skills. Training and supervised exposure are not independent specialist certifications. No years-of-experience estimate is derived from internships.

The generated Supabase Row/Insert/Update contracts and public/admin TypeScript contracts include all five fields. The shared Zod schema accepts them; omitted new fields use the same clinic/Multan/empty-array defaults for legacy payloads. New frontend forms should always send the five fields explicitly to preserve online-only settings on edits.

## Existing server API

Import functions from `@/admin/clinicians.functions`:

- `listPublishedClinicianProfiles()` and `getPublishedClinicianProfileBySlug(...)` keep the active/published filters and explicit public projection, now including all five fields. Portrait resolution is unchanged.
- `listAdminClinicianProfiles()` keeps verified bearer-token and database-backed admin/super-admin authorization.
- `saveAdminClinicianProfile(...)` continues using the parsed shared payload for insert/update, so the five fields travel through the existing write path. No auth accounts are created.
- Remove/unpublish, clear portrait, signed photo upload, and unused-photo removal actions are unchanged.

Shared types and photo constants remain in `@/admin/clinician-profile.contract`. Publication, routing, directory rendering, WhatsApp links, and shared UI are frontend responsibilities; this backend-only branch changes no UI files.

## Transactional Ariba profile insert

`20261021000000_add_clinician_service_and_cv_fields.sql` adds the columns and inserts Ariba in one `BEGIN`/`COMMIT` transaction. No separately configured seed mechanism is required. The standalone seed file has been removed to avoid duplicate content sources. The insert uses root slug `ariba-babar` with `service_mode='online_only'`, city `Rahim Yar Khan, Pakistan`, WhatsApp `923120102560`, active/published flags, explicit SEO title/description, and null photo fields. Years of experience remain null. An initials placeholder is a frontend concern.

The migration slug above is historical. The existing public profile is currently exposed at `/dr-ariba-babar-pt`; use that verified public path for links and SEO references. This route correction does not alter the profile row or any database state.

Only the owner-provided CV details are included. Education, four internship entries, training/volunteer work, and research remain separate. `specialties` is empty; `expertise` holds the eight CV skill groups rather than specialist claims, with supervised exposure explicit in biography and experience. Dry needling appears in training, not as certification. No public email or invented physical branch is added.

`ON CONFLICT (slug) DO NOTHING` makes reruns non-destructive: existing clinicians and later owner edits, publication changes, contact changes, and photos are not overwritten. A conflicting existing slug must be reviewed rather than silently replaced.

## Production prerequisites: do not blindly push migrations

An earlier owner-confirmed production snapshot for project `vagsksstptqqcloccavs` recorded four clinician rows, no Ariba slug, and none of the five new columns at that time. This is historical context, not a current database inventory. Its live migration ledger then contained:

- `20261020163455_create_clinician_management_tables_only`
- `20261020163839_create_clinician_photos_storage_bucket`

Those live-only setup migrations were absent from repository main at the time of that earlier snapshot. The older checked-in `20261017090000_add_clinician_profile_management.sql` is an object-creation proposal and must **not** be replayed against existing production objects. Do not run `supabase db push` against this unreconciled history. Existing access/storage descriptions in older proposals are not evidence of current production configuration or of the present profile row.

Before a separately approved rollout: reconcile the ledger with an authorized owner, verify backup/PITR availability without assuming a backup exists, review the exact combined schema/content SQL, and test compatible frontend/backend changes together in staging. Then coordinate the combined migration before code that selects the new columns. `supabase/config.toml` retains its existing stale project ref unchanged; it is not a safe production target selector.

`20261021000000_add_clinician_service_and_cv_fields.sql` adds only the existing clinician table's five columns, related checks and column comments, and inserts the single Ariba row without updating conflicting rows. It creates no tables, policies, grants, buckets, roles, or triggers. No production SQL, migration, seed, merge, or deployment was executed by this task.

If an application rollback is necessary, preserve added columns and content; do not drop the clinician table, storage bucket, or existing records. Any destructive cleanup requires a separate reviewed plan.

## Tests

`npm test`, `npm run lint`, `./node_modules/.bin/tsc --noEmit`, and `npm run build` validate the backend-only patch. New unit tests cover service/city/list boundaries, exact SQL defaults, additive scope, and seed safety.

`node tests/clinician-migration-smoke.mjs` requires local PostgreSQL binaries and creates a disposable Unix-socket-only cluster. It tests transaction rollback and full migration reruns, exact legacy defaults, constraint failures, preservation of four synthetic existing rows and their RLS/policy/grant metadata, correct Ariba CV/contact/SEO/photo fields, and preservation of owner edits after a migration rerun. It never reads production database settings. This does not establish production RLS behavior or substitute for staging authorization/upload tests.

## Per-clinician consultation hours

The additive migration `20261210210000_add_clinician_consultation_hours.sql` adds `consultation_hours_enabled` (default `false`) and `consultation_hours` (default empty text array). Existing profiles remain hidden until an administrator explicitly enables the section and enters confirmed hours. The admin editor stores the setting and schedule per clinician; the public profile renders the section only when the toggle is enabled and at least one schedule entry exists. No hours are prefilled or inferred from clinic opening hours, and no clinician hours are shown on the homepage. When a patient opens booking from a clinician profile, the booking page resolves that exact published clinician and displays only that clinician's enabled, populated consultation hours. The general booking page remains unchanged when no clinician is selected. Clinic opening hours remain a separate business-level fact.

The migration is committed for review only. Do not apply it to production until the current production migration ledger is reconciled and a staging rollout is verified, as described above. The application code must not be deployed against a database that has not received this additive migration because the public clinician projection selects the new columns.
