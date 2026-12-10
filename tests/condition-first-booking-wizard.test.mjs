import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");

test("booking route targets local physiotherapy appointment intent without changing its URL", () => {
  const route = source("routes/book-appointment.tsx");
  assert.ok(route.includes('createFileRoute("/book-appointment")'));
  assert.ok(route.includes('canonical("/book-appointment")'));
  assert.ok(route.includes('const TITLE = "Book a Physiotherapy Appointment in Multan | PainFix"'));
  assert.ok(route.includes("Book Your Physiotherapy Appointment in Multan"));
  assert.ok(route.includes("Book a physiotherapy appointment in Multan with PainFix."));
  assert.ok(route.includes("<ConditionFirstBookingWizard"));
  assert.ok(route.includes("Visit our clinic"));
  assert.ok(route.includes("Visit me at home"));
  assert.ok(route.includes("Talk to us online"));
  assert.ok(!route.includes("Choose your appointment"));
  assert.ok(route.includes("aria-pressed={selected}"));
  assert.ok(route.includes("serviceImages[\"manual-therapy\"]"));
  assert.ok(route.includes("serviceImages[\"home-physiotherapy\"]"));
  assert.ok(route.includes("serviceImages[\"posture-ergonomic-assessment\"]"));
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
