import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL("../src/" + path, import.meta.url), "utf8");
const normalize = (value) => value.replace(/\s+/g, " ").trim();

test("homepage keeps the primary Multan physiotherapist keyword and canonical URL", () => {
  const home = source("routes/index.tsx");
  const hero = source("components/site/Hero.tsx");
  assert.ok(home.includes('const TITLE = "Best Physiotherapist in Multan | PainFix Clinic"'));
  assert.ok(home.includes('rel: "canonical", href:') && home.includes("SITE_URL"));
  assert.ok(hero.includes("Physiotherapist"));
  assert.ok(hero.includes('home-hero__accent">Multan.'));
});

test("homepage metadata covers the clinic and core treatment-intent cluster without keyword stuffing", () => {
  const home = source("routes/index.tsx");
  assert.ok(home.includes("PainFix Physiotherapy Clinic in Multan"));
  assert.ok(home.includes("Physiotherapy near you"));
  assert.ok(home.includes("back pain and rehab"));
  assert.ok(home.includes("DPT-led care in Shalimar Colony"));
  assert.ok(home.includes("Book a clinic or home visit"));
});

test("homepage hero keeps the primary local heading, booking actions and clinic context", () => {
  const hero = normalize(source("components/site/Hero.tsx"));
  assert.ok(hero.includes('className="home-hero__heading home-hero__heading--top"'));
  assert.ok(hero.includes('Physiotherapist in <span className="home-hero__accent">Multan.'));
  assert.ok(hero.includes("Book a clinic appointment"));
  assert.ok(hero.includes("Book a home visit"));
  assert.ok(hero.includes("Shalimar Colony, Multan"));
  assert.ok(!hero.includes("home-hero__description"));
});

test("homepage links priority condition keywords to their own dedicated condition URLs", () => {
  const conditions = normalize(source("components/site/Conditions.tsx"));
  for (const phrase of [
    "back pain",
    "sciatica",
    "knee pain",
    "neck pain",
    "frozen shoulder",
    "stroke",
  ]) {
    assert.ok(
      conditions.toLowerCase().includes(phrase),
      "Missing homepage condition keyword: " + phrase,
    );
  }
  for (const slug of [
    "back-pain",
    "sciatica",
    "knee-pain",
    "neck-pain",
    "frozen-shoulder",
    "slipped-disc",
    "stroke-rehabilitation",
  ]) {
    assert.ok(
      conditions.includes('conditionSlug: "' + slug + '"'),
      "Missing homepage link to condition page: " + slug,
    );
  }
  assert.ok(conditions.includes('to="/conditions/$slug"'));
  assert.ok(conditions.includes('action: "Back pain treatment in Multan"'));
  assert.ok(conditions.includes("movement-related limitations in Multan"));
});

test("Multan clinic section provides accurate local details, Urdu context and links to real care pathways", () => {
  const local = normalize(source("components/site/CityServices.tsx"));
  for (const phrase of [
    "Physiotherapy Clinic in Multan",
    "Shalimar Colony, Multan",
    "Usman Raja Market",
    "0314-3039582",
    "Monday–Saturday, 11:00 AM–4:00 PM",
    'lang="ur" dir="rtl"',
    "پین فکس فزیوتھراپی کلینک",
  ]) {
    assert.ok(local.includes(phrase), "Missing local clinic information: " + phrase);
  }
  for (const slug of [
    "/conditions/back-pain",
    "/conditions/sciatica",
    "/conditions/knee-pain",
    "/conditions/shoulder-pain",
    "/conditions/sports-injuries",
    "/conditions/stroke-rehabilitation",
    "/conditions/post-surgical-rehabilitation",
    "/home-visit",
  ]) {
    assert.ok(local.includes(slug), "Missing local pathway link: " + slug);
  }
  assert.ok(!local.includes("patients treated"));
  assert.ok(!local.includes("number of reviews"));
});

test("dedicated condition pages retain canonical metadata and are included through the sitemap data", () => {
  const route = source("routes/conditions.$slug.tsx");
  const sitemap = source("routes/sitemap[.]xml.ts");
  const data = source("data/conditions.ts");
  assert.ok(route.includes("getCondition(params.slug)"));
  assert.ok(route.includes("canonical(path)"));
  assert.ok(sitemap.includes("...conditions.map((c)"));
  assert.ok(
    data.includes('metaTitle: "Stroke Rehabilitation in Multan | Physiotherapy — PainFix"'),
  );
  for (const slug of [
    "back-pain",
    "sciatica",
    "knee-pain",
    "neck-pain",
    "frozen-shoulder",
    "slipped-disc",
    "stroke-rehabilitation",
  ]) {
    assert.ok(
      data.includes('slug: "' + slug + '"'),
      "Missing dedicated condition page data: " + slug,
    );
  }
});
