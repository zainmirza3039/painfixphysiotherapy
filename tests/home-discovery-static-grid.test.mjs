import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const readHomeSection = async (file) =>
  readFile(new URL(`../src/components/site/${file}`, import.meta.url), "utf8");

test("homepage condition cards are a six-item static grid with local-language search terms", async () => {
  const source = await readHomeSection("Conditions.tsx");
  assert.match(source, /const featuredConditions: FeaturedCondition\[\] = \[/);
  assert.equal((source.match(/conditionSlug: "/g) ?? []).length, 6);
  for (const phrase of [
    "Kamar Dard",
    "Gardan Dard",
    "Sciatica",
    "Slip Disc",
    "Ghutnon Ka Dard",
    "Falij",
    "Aam takaleef jin ka hum jaiza lete hain",
    "Tamam takaleef dekhein",
    "Kamar dard ke bare mein mazeed jaanain",
    "Gardan dard ke bare mein mazeed jaanain",
  ]) {
    assert.ok(source.includes(phrase), `Expected local search phrase: ${phrase}`);
  }
  for (const englishLabel of [
    "Common problems we assess",
    "All conditions",
    "Back pain treatment in Multan",
  ]) {
    assert.ok(!source.includes(englishLabel), `Unexpected English card label: ${englishLabel}`);
  }
});

test("treatment catalogue retains its six service routes independently of the homepage", async () => {
  const source = await readHomeSection("Services.tsx");
  assert.match(source, /const treatmentServices: TreatmentService\[\] = \[/);
  assert.equal((source.match(/slug: "/g) ?? []).length, 6);
  assert.match(source, /grid-cols-2[\s\S]*lg:grid-cols-3/);
  assert.doesNotMatch(source, /HomeCardCarousel|painfix-card-slider|aria-roledescription="slide"/);
  for (const phrase of [
    "Manual Therapy",
    "Exercise Therapy",
    "Electrotherapy",
    "Sports Injury",
    "Ghar Par Physio",
    "Falij Rehabilitation",
  ]) {
    assert.ok(source.includes(phrase), `Expected treatment phrase: ${phrase}`);
  }
  for (const slug of [
    "manual-therapy",
    "exercise-therapy",
    "electrotherapy",
    "sports-rehabilitation",
    "home-physiotherapy",
    "stroke-rehabilitation",
  ]) {
    assert.ok(source.includes(`slug: "${slug}"`), `Expected valid service slug: ${slug}`);
  }
});
