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
  assert.ok(hero.includes('home-hero__accent">Multan'));
});

test("homepage metadata identifies PainFix, its Shalimar Colony location and treatment scope", () => {
  const home = source("routes/index.tsx");
  assert.ok(
    home.includes(
      "Need a physiotherapist in Multan? PainFix provides care for back pain, sciatica, neck and knee pain, sports injuries and stroke rehabilitation. Book today.",
    ),
  );
  assert.ok(home.includes("sciatica"));
  assert.ok(home.includes("sports injuries and stroke rehabilitation."));
  assert.ok(home.includes("Book today."));
});

test("homepage hero keeps the primary local heading, booking actions and clinic context", () => {
  const hero = normalize(source("components/site/Hero.tsx"));
  assert.ok(hero.includes('className="home-hero__heading"'));
  assert.ok(hero.includes('<span className="home-hero__title-line">Physiotherapist in</span>'));
  assert.ok(hero.includes('<span className="home-hero__accent">Multan</span>'));
  assert.ok(hero.includes("Request a clinic appointment"));
  assert.ok(hero.includes('data-cta-location="homepage_hero_clinic"'));
  assert.ok(hero.includes("Request a home visit"));
  assert.ok(hero.includes('data-cta-location="homepage_hero_home_visit"'));
  assert.ok(hero.includes("Our team will confirm availability"));
  assert.ok(hero.includes("Shalimar Colony, Multan"));
  assert.ok(hero.includes("home-hero__description"));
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
    "slipped-disc",
    "stroke-rehabilitation",
  ]) {
    assert.ok(
      conditions.includes('conditionSlug: "' + slug + '"'),
      "Missing homepage link to condition page: " + slug,
    );
  }
  assert.ok(conditions.toLowerCase().includes("frozen shoulder"));
  assert.ok(conditions.includes('to="/conditions/$slug"'));
  assert.ok(conditions.includes('action: "Kamar dard ke bare mein mazeed jaanain"'));
  assert.ok(conditions.includes("Kamar ki akran, uthne-baithne mein dard"));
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

test("neurological rehabilitation conditions and acupuncture are published in the service and condition catalogues", () => {
  const conditions = source("data/conditions.ts");
  const services = source("data/services.ts");
  const conditionIndex = source("routes/conditions.index.tsx");
  const sitemap = source("routes/sitemap[.]xml.ts");
  for (const slug of [
    "guillain-barre-syndrome",
    "spinal-cord-injury-rehabilitation",
    "parkinsons-disease-rehabilitation",
    "multiple-sclerosis-rehabilitation",
    "cerebral-palsy-rehabilitation",
    "traumatic-brain-injury-rehabilitation",
    "peripheral-neuropathy-rehabilitation",
    "post-polio-syndrome-rehabilitation",
  ]) {
    assert.ok(
      conditions.includes('slug: "' + slug + '"'),
      "Missing neurological condition: " + slug,
    );
  }
  assert.ok(services.includes('slug: "acupuncture"'));
  assert.ok(services.includes("Evidence for acupuncture differs by condition"));
  assert.ok(services.includes("Sterile single-use acupuncture needles"));
  assert.ok(conditions.includes('"acupuncture"'));
  assert.ok(conditionIndex.includes("GBS and neurological rehabilitation"));
  assert.ok(sitemap.includes("...services.map((s)"));
  assert.ok(sitemap.includes("...conditions.map((c)"));
});
