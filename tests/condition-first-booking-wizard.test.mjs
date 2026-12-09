import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");

test("booking route uses the condition-first wizard and preserves its canonical route", () => {
  const route = source("routes/book-appointment.tsx");
  assert.ok(route.includes('createFileRoute("/book-appointment")'));
  assert.ok(route.includes("<ConditionFirstBookingWizard"));
  assert.ok(route.includes('canonical("/book-appointment")'));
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
