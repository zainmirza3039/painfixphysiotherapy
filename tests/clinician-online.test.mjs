import assert from "node:assert/strict";
import test from "node:test";
import { toClinicianView } from "../src/lib/clinician-view.ts";
import {
  clinicianServiceLabel,
  clinicianWhatsAppUrl,
  isOnlineClinician,
  isClinicClinicianInCity,
} from "../src/lib/clinician-service.ts";
import {
  clinicianFormToInput,
  clinicianProfileToForm,
  emptyClinicianForm,
} from "../src/admin/clinician-form.ts";

const profile = {
  name: "Ariba Babar",
  full_name: "ARIBA BABAR, DPT",
  designation: "Doctor of Physical Therapy",
  professional_title: "Doctor of Physical Therapy",
  credentials: "DPT",
  slug: "dr-ariba-babar-pt",
  service_mode: "online_only",
  city: "Pakistan",
  photo_url: null,
  whatsapp_number: "923120102560",
  phone_display: "+92 312 0102560",
  experience: ["Supervised internship"],
  training: ["Dry needling training"],
  research: ["Cross-sectional study"],
};

test("online view retains managed mode, location-neutral label, CV sections and AB initials", () => {
  const doc = toClinicianView(profile);
  assert.equal(doc.initials, "AB");
  assert.equal(doc.photo, null);
  assert.equal(isOnlineClinician(doc), true);
  assert.equal(clinicianServiceLabel(doc), "Online physiotherapy consultation");
  assert.deepEqual(doc.profile.experience, profile.experience);
  assert.deepEqual(doc.profile.training, profile.training);
  assert.deepEqual(doc.profile.research, profile.research);
  const url = new URL(clinicianWhatsAppUrl(doc));
  assert.equal(url.pathname, "/923120102560");
  assert.match(url.searchParams.get("text"), /online physiotherapy consultation with Ariba Babar/);
  assert.doesNotMatch(url.searchParams.get("text"), /Multan|at PainFix Physiotherapy Clinic/);
});

test("legacy view and booking keep clinic defaults and original message", () => {
  const { service_mode, city, experience, training, research, ...legacy } = profile;
  const doc = toClinicianView(legacy);
  assert.equal(doc.serviceMode, "clinic");
  assert.equal(doc.city, "Multan");
  assert.deepEqual(doc.profile.experience, []);
  assert.equal(
    new URL(clinicianWhatsAppUrl(doc)).searchParams.get("text"),
    "Hi, I'd like a physiotherapy consultation with Ariba Babar at PainFix Physiotherapy Clinic.",
  );
  assert.equal(clinicianWhatsAppUrl({ ...doc, whatsapp: "" }), null);
});

test("admin conversion round-trips service mode and all CV lists without inventing claims", () => {
  const form = {
    ...emptyClinicianForm(),
    service_mode: "online_only",
    city: " Pakistan ",
    experienceText: " Supervised internship\n\nSecond placement ",
    trainingText: "Dry needling training",
    researchText: " Cross-sectional study ",
  };
  const input = clinicianFormToInput(form, null);
  assert.equal(input.service_mode, "online_only");
  assert.equal(input.city, "Pakistan");
  assert.deepEqual(input.experience, ["Supervised internship", "Second placement"]);
  assert.deepEqual(input.training, ["Dry needling training"]);
  assert.deepEqual(input.research, ["Cross-sectional study"]);
  const roundTrip = clinicianProfileToForm({ ...input, id: "synthetic-id" });
  assert.equal(roundTrip.service_mode, "online_only");
  assert.equal(roundTrip.trainingText, "Dry needling training");
  assert.equal(clinicianProfileToForm({}).city, "Multan");
});

test("Multan local pages include only in-person clinicians based in Multan", () => {
  const onlineOtherCity = toClinicianView({ ...profile, city: "Other city, Pakistan" });
  const onlineMultan = { ...onlineOtherCity, serviceMode: "online_only", city: "Multan" };
  const clinicOtherCity = {
    ...onlineOtherCity,
    serviceMode: "clinic",
    city: "Other city, Pakistan",
  };
  const clinicMultan = {
    ...onlineOtherCity,
    serviceMode: "clinic",
    city: "Multan, Punjab, Pakistan",
  };
  const legacyMultan = { ...onlineOtherCity, serviceMode: undefined, city: undefined };

  assert.equal(isClinicClinicianInCity(onlineOtherCity, "Multan"), false);
  assert.equal(isClinicClinicianInCity(onlineMultan, "Multan"), false);
  assert.equal(isClinicClinicianInCity(clinicOtherCity, "Multan"), false);
  assert.equal(isClinicClinicianInCity(clinicMultan, "Multan"), true);
  assert.equal(isClinicClinicianInCity(legacyMultan, "Multan"), true);
});
