import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const readHomeSection = async (file) =>
  readFile(new URL(`../src/components/site/${file}`, import.meta.url), "utf8");

test("homepage condition cards are a six-item static grid with local-language search terms", async () => {
  const source = await readHomeSection("Conditions.tsx");
  assert.match(source, /const featuredConditions: FeaturedCondition\[\] = \[/);
  assert.equal((source.match(/conditionSlug: "/g) ?? []).length, 6);
  assert.match(source, /grid-cols-2[\s\S]*lg:grid-cols-3/);
  assert.doesNotMatch(source, /HomeCardCarousel|painfix-card-slider|aria-roledescription="slide"/);
  for (const phrase of [
    "Kamar Dard",
    "Gardan Dard",
    "Sciatica",
    "Slip Disc",
    "Ghutnon Ka Dard",
    "Falij",
  ]) {
    assert.ok(source.includes(phrase), `Expected local search phrase: ${phrase}`);
  }
});

test("homepage treatment cards are a six-item static grid using real service routes", async () => {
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
