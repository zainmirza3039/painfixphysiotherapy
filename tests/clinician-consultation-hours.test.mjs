import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { clinicianProfileInputSchema } from "../src/admin/clinician-profile.contract.ts";
import { clinicianFormToInput, clinicianProfileToForm, emptyClinicianForm } from "../src/admin/clinician-form.ts";
import { toClinicianView } from "../src/lib/clinician-view.ts";

const repo = new URL("../", import.meta.url);
const base = () => ({
  ...clinicianFormToInput({
    ...emptyClinicianForm(), slug: "dr-hours-test", name: "Dr. Hours Test",
    full_name: "Dr. Hours Test PT", designation: "Physiotherapist",
    professional_title: "Physiotherapist", credentials: "DPT",
  }, null),
  id: "b13b160c-52d8-4dc1-846c-6cdbdc07d449",
  created_at: "2026-10-01T00:00:00Z", updated_at: "2026-10-01T00:00:00Z",
  photo_url: null, resolved_photo_url: null,
});

test("consultation hours default to disabled and empty; no schedule is fabricated", () => {
  const form = {
    ...emptyClinicianForm(),
    slug: "dr-hours-test",
    name: "Dr. Hours Test",
    full_name: "Dr. Hours Test PT",
    designation: "Physiotherapist",
    professional_title: "Physiotherapist",
    credentials: "DPT",
  };
  const payload = clinicianFormToInput(form, null);
  assert.equal(payload.consultation_hours_enabled, false);
  assert.deepEqual(payload.consultation_hours, []);
  assert.equal(clinicianProfileInputSchema.safeParse(payload).success, true);
});

test("consultation hours survive admin form round-trip and remain clinician-specific", () => {
  const profile = { ...base(), consultation_hours_enabled: true, consultation_hours: ["Monday: 2:00 PM–5:00 PM", "Thursday: 3:00 PM–6:00 PM"] };
  const form = clinicianProfileToForm(profile);
  assert.equal(form.consultationHoursEnabled, true);
  assert.equal(form.consultationHoursText, profile.consultation_hours.join("\n"));
  const payload = clinicianFormToInput(form, null);
  assert.equal(payload.consultation_hours_enabled, true);
  assert.deepEqual(payload.consultation_hours, profile.consultation_hours);
  const view = toClinicianView(profile);
  assert.equal(view.consultationHoursEnabled, true);
  assert.deepEqual(view.consultationHours, profile.consultation_hours);
  const hidden = toClinicianView({ ...profile, consultation_hours_enabled: false });
  assert.equal(hidden.consultationHoursEnabled, false);
});

test("public profile renders consultation hours only when enabled and populated; admin owns the toggle", async () => {
  const [page, admin] = await Promise.all([
    readFile(new URL("src/components/site/DoctorProfile.tsx", repo), "utf8"),
    readFile(new URL("src/routes/_authenticated/admin.clinicians.tsx", repo), "utf8"),
  ]);
  assert.match(page, /doc\.consultationHoursEnabled && \(doc\.consultationHours\?\.length \?\? 0\) > 0/);
  assert.match(page, /doc\.consultationHours\?\.map/);
  assert.match(admin, /Show consultation hours on this profile/);
  assert.match(admin, /Keep OFF until this clinician's schedule is confirmed/);
  assert.match(admin, /No hours are assumed or prefilled/);
});

test("consultation-hours migration is additive and defaults existing clinicians to hidden", async () => {
  const sql = await readFile(new URL("supabase/migrations/20261210210000_add_clinician_consultation_hours.sql", repo), "utf8");
  assert.match(sql, /ADD COLUMN IF NOT EXISTS consultation_hours_enabled boolean NOT NULL DEFAULT false/);
  assert.ok(sql.includes("ADD COLUMN IF NOT EXISTS consultation_hours text[] NOT NULL DEFAULT '{}'::text[]"));
  assert.ok(sql.includes("CHECK (cardinality(consultation_hours) <= 14)"));
  assert.ok(sql.includes("BEGIN;") && sql.includes("COMMIT;"));
  assert.doesNotMatch(sql, /DROP TABLE|DELETE FROM|UPDATE public\.clinician_profiles/i);
});
