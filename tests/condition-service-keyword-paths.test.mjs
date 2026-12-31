import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL("../src/" + path, import.meta.url), "utf8");
const normalize = (value) => value.replace(/\\s+/g, " ").trim();

test("condition H1s reinforce existing Multan treatment intent without changing canonical URLs", () => {
  const route = normalize(source("routes/conditions.$slug.tsx"));
  for (const title of [
    "Back Pain Treatment in Multan",
    "Sciatica Treatment in Multan",
    "Knee Pain Treatment in Multan",
    "Knee Osteoarthritis Physiotherapy in Multan",
    "Frozen Shoulder Treatment in Multan",
    "Vertigo & Balance Physiotherapy in Multan",
    "Stroke Recovery: Rehabilitation Guide",
    "Recovery After Surgery: Rehabilitation Guide",
    "Slipped Disc Treatment in Multan",
  ]) {
    assert.ok(route.includes('"' + title + '"'));
  }
  assert.ok(route.includes("canonical(path)"));
});

test("condition pages provide direct local clinic and home-visit booking paths", () => {
  const route = normalize(source("routes/conditions.$slug.tsx"));
  assert.ok(route.includes('to="/book-appointment"'));
  assert.ok(route.includes('search={{ service: "clinic" }}'));
  assert.ok(!route.includes('to="/physiotherapist-in-multan"'));
  assert.ok(route.includes('to="/home-visit"'));
  assert.ok(route.includes("Book a Physiotherapy Assessment in Multan"));

  const booking = source("lib/city-booking.ts");
  assert.ok(booking.includes('{ value: "clinic", label: "Clinic appointment" }'));
  assert.ok(
    booking.includes('bookingServices("multan").find((entry) => entry.value === search.service)'),
  );
});

test("home physiotherapy service page routes booking to the dedicated home-visit page", () => {
  const route = normalize(source("routes/services.$slug.tsx"));
  const fees = source("data/serviceFees.ts");
  assert.ok(route.includes('service.slug === "home-physiotherapy"'));
  assert.ok(route.includes('to="/home-visit"'));
  assert.ok(route.includes("SERVICE_FEES.homeVisit.displayPrice"));
  assert.ok(fees.includes('description: "Includes one treatment session and travel."'));
});

test("sciatica page avoids claiming manual therapy physically reduces nerve compression", () => {
  const conditions = source("data/conditions.ts");
  assert.ok(!conditions.includes("Manual therapy to reduce nerve compression"));
  assert.ok(
    conditions.includes(
      "Manual therapy only when clinically indicated, as an adjunct to active rehabilitation rather than a stand-alone treatment",
    ),
  );
  assert.ok(
    conditions.includes(
      "Recovery varies with the cause, duration, severity and presence of neurological deficits.",
    ),
  );
});

test("existing condition keyword ownership and canonical route remain unchanged", () => {
  const conditions = source("data/conditions.ts");
  const route = source("routes/conditions.$slug.tsx");
  for (const [slug, title] of [
    ["back-pain", "Back Pain & Kamar Dard Treatment in Multan | PainFix"],
    ["sciatica", "Sciatica & Nerve Pain Treatment in Multan | PainFix"],
    ["frozen-shoulder", "Frozen Shoulder in Multan | PainFix Physiotherapy"],
    ["knee-pain", "Knee Pain Treatment in Multan | Physiotherapy — PainFix"],
    ["slipped-disc", "Slipped Disc Treatment in Multan | Physiotherapy — PainFix"],
    ["stroke-rehabilitation", "Stroke Recovery Guide | PainFix Multan"],
  ]) {
    assert.ok(conditions.includes('slug: "' + slug + '"'));
    assert.ok(conditions.includes('metaTitle: "' + title + '"'));
  }
  assert.ok(route.includes("canonical(path)"));
});
