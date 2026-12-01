import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const sitemap = await readFile(new URL("../src/routes/sitemap[.]xml.ts", import.meta.url), "utf8");

test("blog archive lastmod follows the latest static or published CMS article update", () => {
  assert.match(sitemap, /const latestBlogUpdate = \[/);
  assert.match(sitemap, /\.\.\.blogPosts\.map\(\(post\) => post\.updated\)/);
  assert.match(sitemap, /\.\.\.dbPosts\.map\(\(post\) => post\.updated_at\)/);
  assert.match(sitemap, /\.map\(\(date\) => date\.slice\(0, 10\)\)/);
  assert.match(sitemap, /\{ path: "\/blog", lastmod: latestBlogUpdate, changefreq: "weekly"/);
});

test("sitemap excludes retired Multan landing URLs and legacy service aliases", () => {
  for (const path of [
    "/best-physiotherapist-in-multan",
    "/physiotherapist-in-multan",
    "/physiotherapy-in-multan",
    "/physiotherapy-clinic-in-multan",
    "/services/home-physiotherapy",
  ]) {
    assert.ok(sitemap.includes(`"${path}"`), `Missing redirect exclusion for ${path}`);
  }
  assert.match(
    sitemap,
    /const canonicalEntries = entries\.filter\(\(entry\) => !redirectedLandingPaths\.has\(entry\.path\)\)/,
  );
  assert.match(sitemap, /const urls = canonicalEntries\.map\(/);
});
