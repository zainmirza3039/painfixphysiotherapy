import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");

test("booking route targets local physiotherapy appointment intent without changing its URL", () => {
  const route = source("routes/book-appointment.tsx");
  assert.ok(route.includes('createFileRoute("/book-appointment")'));
  assert.ok(route.includes('canonical("/book-appointment")'));
  assert.ok(route.includes('"Book a Physiotherapy Appointment in Multan | PainFix"'));
  assert.ok(route.includes('"Book a Clinic Physiotherapy Appointment in Multan | PainFix"'));
  assert.ok(route.includes('"Request a Home Physiotherapy Visit in Multan | PainFix"'));
  assert.ok(route.includes('"Book an Online Physiotherapy Consultation | PainFix"'));
  assert.ok(route.includes('loaderDeps: ({ search }) => ({ clinicianSlug: search.clinician, service: search.service })'));
  assert.ok(route.includes('canonical("/book-appointment")'));
  assert.ok(route.includes("Book Your Physiotherapy Appointment in Multan"));
  assert.ok(route.includes("Book a physiotherapy appointment in Multan with PainFix."));
  assert.ok(route.includes("<ConditionFirstBookingWizard"));
  assert.ok(route.includes("Visit our clinic"));
  assert.ok(route.includes("Visit me at home"));
  assert.ok(route.includes("Talk to us online"));
  assert.ok(!route.includes("Choose your appointment"));
  assert.ok(route.includes("aria-pressed={selected}"));
  assert.ok(route.includes("38eeb31e-b843-479d-813c-b6d0c2d39a5b-285388.jpg"));
  assert.ok(route.includes("f8642de4-7586-4026-8b5a-cb57628813f0-285387.jpg"));
  assert.ok(route.includes("c394dee6-c8ed-44dc-9cee-88b362d11dca-285382.jpg"));
  assert.ok(!route.includes("serviceImages["));
});

test("condition intake is carried into both existing booking submission paths", () => {
  const wizard = source("components/site/ConditionFirstBookingWizard.tsx");
  const cityForm = source("components/site/CityBookingForm.tsx");
  const homeVisit = source("components/site/HomeVisitForm.tsx");
  assert.ok(wizard.includes('"Sciatica"'));
  assert.ok(wizard.includes("new or worsening leg weakness"));
  assert.ok(wizard.includes("new loss of bladder/bowel control"));
  assert.ok(wizard.includes("intakeSummary={summary}"));
  assert.ok(cityForm.includes("initialCondition={initialCondition}"));
  assert.ok(cityForm.includes("intakeSummary={intakeSummary}"));
  assert.ok(homeVisit.includes("createInitialValues(initialCondition, intakeSummary)"));
});

test("sciatica red-flag screening must be answered before routine booking can continue", () => {
  const wizard = source("components/site/ConditionFirstBookingWizard.tsx");
  assert.ok(wizard.includes("needsUrgentAssessment || (isSciatica && !redFlag)"));
  assert.ok(wizard.includes("seek emergency medical assessment now"));
});
