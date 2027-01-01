import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL("../src/" + path, import.meta.url), "utf8");
const normalize = (value) => value.replace(/\s+/g, " ").trim();

test("homepage keeps the primary Multan physiotherapist keyword and canonical URL", () => {
  const home = source("routes/index.tsx");
  const hero = normalize(source("components/site/Hero.tsx"));
  assert.ok(
    home.includes('const TITLE = "Best Physiotherapist in Multan | PainFix Physiotherapy Clinic"'),
  );
  assert.ok(home.includes('rel: "canonical", href:') && home.includes("SITE_URL"));
  assert.ok(hero.includes("Best Physiotherapy Options"));
  assert.ok(hero.includes('home-hero__accent">{" in Multan"}'));
});

test("homepage metadata identifies PainFix, its Shalimar Colony location and treatment scope", () => {
  const home = source("routes/index.tsx");
  const hero = normalize(source("components/site/Hero.tsx"));
  assert.ok(
    home.includes(
      "Searching for the best physiotherapy options in Multan? PainFix offers tailored treatment for back pain, sports injuries, and more. Book your appointment today!",
    ),
  );
  assert.ok(hero.includes("sciatica"));
  assert.ok(hero.includes("Shalimar Colony"));
  assert.ok(hero.includes("sports injuries") && hero.includes("stroke rehabilitation"));
  assert.ok(home.includes("Book your appointment today!"));
});

test("homepage hero communicates local clinic relevance and representative treatment scope", () => {
  const hero = normalize(source("components/site/Hero.tsx"));
  assert.ok(
    hero.includes(
      "Physiotherapy for back and neck pain, sciatica, sports injuries and stroke rehabilitation at our Shalimar Colony clinic in Multan. Care starts with an individual assessment.",
    ),
  );
});

test("homepage hero keeps the primary local heading, booking actions and clinic context", () => {
  const hero = normalize(source("components/site/Hero.tsx"));
  assert.ok(hero.includes('className="home-hero__heading"'));
  assert.ok(
    hero.includes('<span className="home-hero__title-line">Best Physiotherapy Options</span>'),
  );
  assert.ok(hero.includes('<span className="home-hero__accent">{" in Multan"}</span>'));
  assert.ok(hero.includes("Book an appointment"));
  assert.ok(hero.includes('data-cta-location="homepage_hero_booking"'));
  assert.ok(hero.includes('href="/book-appointment"'));
  assert.equal((hero.match(/className="home-hero__appointment"/g) ?? []).length, 1);
  assert.doesNotMatch(hero, /Request a clinic appointment|Request a home visit/);
  assert.ok(hero.includes("Our team will confirm availability"));
  assert.ok(hero.includes("Shalimar Colony, Multan"));
  assert.ok(hero.includes("Mon–Sat, 11:00 AM–4:00 PM"));
  assert.ok(hero.includes("Sunday by appointment"));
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
  assert.ok(route.includes("getConditionPageData(params.slug)"));
  assert.ok(route.includes("canonical(path)"));
  assert.ok(sitemap.includes("...conditions.map((c)"));
  assert.ok(data.includes('metaTitle: "Stroke Recovery Guide | PainFix Multan"'));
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
