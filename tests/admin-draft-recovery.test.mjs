import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("experience approval compares dates using the clinic timezone", async () => {
  const sql = await read(
    "supabase/migrations/20261215020000_admin_draft_recovery_and_experience_timezone.sql",
  );
  assert.ok(sql.includes("(now() at time zone 'Asia/Karachi')::date"));
  assert.ok(sql.includes("exp.end_date>(now() at time zone 'Asia/Karachi')::date"));
  assert.ok(!sql.includes("(p->>'end_date')::date>CURRENT_DATE"));
  assert.ok(!sql.includes("exp.end_date>CURRENT_DATE"));
});

test("draft storage is authenticated, owner-scoped and expires after 30 days", async () => {
  const [sql, api, hook] = await Promise.all([
    read("supabase/migrations/20261215020000_admin_draft_recovery_and_experience_timezone.sql"),
    read("src/lib/admin-drafts.functions.ts"),
    read("src/hooks/use-admin-form-draft.ts"),
  ]);
  assert.ok(sql.includes("owner_id uuid not null references auth.users(id)"));
  assert.ok(sql.includes("owner_id = (select auth.uid())"));
  assert.ok(sql.includes("interval '30 days'"));
  assert.ok(api.includes('.eq("owner_id", context.userId)'));
  assert.ok(hook.includes("saveAdminFormDraft"));
  assert.ok(!hook.includes("localStorage"));
  assert.ok(!hook.includes("sessionStorage"));
});

test("clinical and patient entry forms use the persistent draft hook", async () => {
  const [experience, patients, appointments, personal] = await Promise.all([
    read("src/components/admin/internships/InternshipAdminPage.tsx"),
    read("src/routes/_authenticated/admin.patients.tsx"),
    read("src/routes/_authenticated/admin.appointments.tsx"),
    read("src/routes/_authenticated/admin.personal-patients.tsx"),
  ]);
  assert.ok(experience.includes("useAdminFormDraft"));
  assert.ok(patients.includes("useAdminFormDraft"));
  assert.ok(appointments.includes("useAdminFormDraft"));
  assert.ok(personal.includes("useAdminFormDraft"));
});
