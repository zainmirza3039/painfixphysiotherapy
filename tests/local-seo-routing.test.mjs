import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const vercel = JSON.parse(readFileSync(new URL("vercel.json", root), "utf8"));
const sitemap = readFileSync(new URL("src/routes/sitemap[.]xml.ts", root), "utf8");
const translations = readFileSync(new URL("src/i18n/translations.ts", root), "utf8");
const homeVisitRoute = readFileSync(new URL("src/routes/home-visit.tsx", root), "utf8");

test("retired physiotherapist landing URL returns 404 and is not redirected", () => {
  assert.equal(
    vercel.redirects.some((rule) => rule.source === "/physiotherapist-in-multan"),
    false,
  );
  assert.match(
    readFileSync(new URL("src/routes/physiotherapist-in-multan.tsx", root), "utf8"),
    /notFound\(\)/,
  );
});

test("retired broad local landing URL is excluded from the sitemap", () => {
  assert.ok(sitemap.includes("...localPages.map"));
  assert.ok(!sitemap.includes('"/physiotherapist-in-multan"'));
  assert.ok(sitemap.includes("redirectedLandingPaths.has(entry.path)"));
});

test("home-visit page confirms Multan-wide coverage in both languages and keeps areas as examples", () => {
  for (const area of [
    "Royal Orchard",
    "DHA Multan",
    "Bosan Road",
    "MDA Chowk",
    "Nagana Chowk",
    "Wapda Town",
    "Shalimar Colony",
  ]) {
    assert.ok(translations.includes(area), `Missing area: ${area}`);
  }
  assert.ok(translations.includes("Home physiotherapy visits are offered across Multan."));
  assert.ok(translations.includes("گھر پر فزیوتھراپی کے وزٹس پورے ملتان میں فراہم کیے جاتے ہیں۔"));
  assert.ok(homeVisitRoute.includes("PainFix arranges home physiotherapy visits across Multan."));
  assert.ok(homeVisitRoute.includes("Coverage includes areas such as Royal Orchard, DHA Multan"));
  assert.ok(
    homeVisitRoute.includes(
      "PainFix ملتان میں گھر پر فزیوتھراپی وزٹس فراہم کرتا ہے۔ اپنا علاقہ یا مکمل پتہ بھیجیں تاکہ ہم آپ کے مقام کے لیے سفری کوریج اور فزیوتھراپسٹ کی دستیابی کی تصدیق کر سکیں۔",
    ),
  );
});
