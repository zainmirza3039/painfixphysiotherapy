import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL("../src/" + path, import.meta.url), "utf8");

test("all five pages identified as orphaned by the third crawl are linked from the blog hub", () => {
  const index = read("routes/blog.index.tsx");
  for (const slug of [
    "improve-athletic-performance-physiotherapy",
    "kamar-dard-vs-sciatica-slipped-disc-nishaniyan",
    "office-back-pain-movement-breaks-multan",
    "physiotherapy-for-elderly",
    "postnatal-physiotherapy",
  ]) {
    assert.ok(index.includes('href="/blog/' + slug + '"'), "Missing blog hub link: " + slug);
  }
});

test("remaining audited article titles stay within 60 characters", () => {
  const blog = read("data/blog.ts");
  for (const title of [
    "Improve Athletic Performance | Sports Physio — PainFix",
    "Physiotherapy for Older Adults | PainFix",
    "Hijama Cupping Therapy: Uses & Safety | PainFix Multan",
  ]) {
    assert.ok(blog.includes('seoTitle: "' + title + '"'), "Missing concise title: " + title);
    assert.ok(title.length <= 60, "Title exceeds 60 characters: " + title);
  }
});

test("Kamar Dard vs Sciatica article title matches Roman Urdu search intent and stays concise", () => {
  const blog = read("data/blog.ts");
  const title = "Kamar Dard vs Sciatica & Slipped Disc: Farq | PainFix";
  assert.ok(blog.includes('seoTitle: "' + title + '"'));
  assert.ok(title.length <= 60);
});

test("blog sitemap entry uses the latest published article update date", () => {
  const sitemap = read("routes/sitemap[.]xml.ts");
  assert.match(
    sitemap,
    /const latestBlogUpdate = \[\s*\.\.\.blogPosts\.map\(\(post\) => post\.updated\),\s*\.\.\.dbPosts\.map\(\(post\) => post\.updated_at\),?\s*\]/,
  );
  assert.match(
    sitemap,
    /\{ path: "\/blog", lastmod: latestBlogUpdate, changefreq: "weekly", priority: "0.9" \}/,
  );
});

test("sitemap response is cached at the CDN with stale-while-revalidate", () => {
  const sitemap = read("routes/sitemap[.]xml.ts");
  assert.ok(
    sitemap.includes(
      '"Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400"',
    ),
  );
});

test("plantar heel pain page uses evidence-aligned terminology and individualized recovery guidance", () => {
  const conditions = read("data/conditions.ts");
  const start = conditions.indexOf('slug: "plantar-fasciitis"');
  const end = conditions.indexOf('slug: "sports-injuries"', start);
  assert.ok(start >= 0 && end > start, "Plantar fasciitis condition data must exist");
  const plantar = conditions.slice(start, end);
  assert.ok(plantar.includes("plantar fasciopathy"));
  assert.ok(plantar.includes("Progressive calf and intrinsic foot-muscle strengthening"));
  assert.ok(plantar.includes("There is no reliable fixed timeline."));
  assert.ok(plantar.includes("calcaneal stress injury"));
  assert.ok(!plantar.includes("Most patients improve within a few weeks"));
  assert.ok(!plantar.includes("resulting from inflammation of the tissue"));
});
