import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("site-wide clinic schema has one stable entity identifier and verified NAP", async () => {
  const [root, constants] = await Promise.all([
    read("src/routes/__root.tsx"),
    read("src/components/site/constants.ts"),
  ]);

  assert.match(root, /"@type": \["MedicalClinic", "LocalBusiness"\]/);
  assert.match(root, /"@id": SITE_URL \+ "\/#clinic"/);
  assert.match(
    root,
    /streetAddress: "Usman Raja Market, Near Khair Ul Maarif School, Shalimar Colony"/,
  );
  assert.match(root, /addressLocality: "Multan"/);
  assert.match(root, /addressRegion: "Punjab"/);
  assert.match(root, /addressCountry: "PK"/);
  assert.match(root, /opens: "11:00"/);
  assert.match(root, /closes: "16:00"/);
  assert.match(constants, /export const SITE_URL = "https:\/\/painfixphysiotherapy\.com"/);
});

test("service, condition, blog and Hijama structured data reference the shared clinic entity", async () => {
  const [services, conditions, blog, hijama, localSeo] = await Promise.all([
    read("src/routes/services.$slug.tsx"),
    read("src/routes/conditions.$slug.tsx"),
    read("src/routes/blog.$slug.tsx"),
    read("src/routes/hijama-cupping-therapy-multan.tsx"),
    read("src/lib/local-seo.ts"),
  ]);

  assert.match(services, /links: canonical\(path\)/);
  assert.match(services, /"@type": "MedicalTherapy"/);
  assert.match(services, /provider: \{ "@id": \x60\$\{SITE_URL\}\/#clinic\x60 \}/);

  assert.match(conditions, /links: canonical\(path\)/);
  assert.match(conditions, /"@type": "MedicalWebPage"/);
  assert.match(conditions, /"@type": "MedicalCondition"/);
  assert.match(conditions, /publisher: \{ "@id": \x60\$\{SITE_URL\}\/#clinic\x60 \}/);

  assert.match(blog, /links: canonical\(path\)/);
  assert.match(blog, /"@type": "BlogPosting"/);
  assert.match(blog, /"@id": \x60\$\{SITE_URL\}\/#clinic\x60/);

  assert.match(hijama, /links: canonical\(PATH\)/);
  assert.match(hijama, /provider: \{ "@id": \x60\$\{SITE_URL\}\/#clinic\x60 \}/);
  assert.match(localSeo, /"@id": SITE_URL \+ "\/#clinic"/);
  assert.match(
    localSeo,
    /streetAddress: "Usman Raja Market, Near Khair Ul Maarif School, Shalimar Colony"/,
  );
});

test("homepage and dynamic detail pages declare self-referencing canonical URLs", async () => {
  const [home, services, conditions, blog, about, contact] = await Promise.all([
    read("src/routes/index.tsx"),
    read("src/routes/services.$slug.tsx"),
    read("src/routes/conditions.$slug.tsx"),
    read("src/routes/blog.$slug.tsx"),
    read("src/routes/about.tsx"),
    read("src/routes/contact.tsx"),
  ]);

  assert.match(home, /rel: "canonical", href: \x60\$\{SITE_URL\}\/\x60/);
  assert.match(services, /links: canonical\(path\)/);
  assert.match(conditions, /links: canonical\(path\)/);
  assert.match(blog, /links: canonical\(path\)/);
  assert.match(about, /canonical\("\/about"\)/);
  assert.match(contact, /canonical\("\/contact"\)/);
});

test("sitemap uses the production origin and includes canonical service and condition collections", async () => {
  const [sitemap, constants, robots, localPages] = await Promise.all([
    read("src/routes/sitemap[.]xml.ts"),
    read("src/components/site/constants.ts"),
    read("public/robots.txt"),
    read("src/data/localPages.ts"),
  ]);

  assert.match(constants, /SITE_URL = "https:\/\/painfixphysiotherapy\.com"/);
  assert.match(sitemap, /const BASE_URL = "https:\/\/painfixphysiotherapy\.com"/);
  assert.match(sitemap, /\.\.\.services\.map\(\(s\) => \(\{/);
  assert.match(sitemap, /path: \x60\/services\/\$\{s\.slug\}\x60/);
  assert.match(sitemap, /\.\.\.conditions\.map\(\(c\) => \(\{/);
  assert.match(sitemap, /path: \x60\/conditions\/\$\{c\.slug\}\x60/);
  assert.match(sitemap, /\.\.\.blogPosts\.map\(\(p\) => \(\{/);
  assert.match(sitemap, /const canonicalEntries = entries\.filter/);
  assert.match(sitemap, /const urls = canonicalEntries\.map/);
  assert.match(robots, /Sitemap: https:\/\/painfixphysiotherapy\.com\/sitemap\.xml/);
  assert.match(localPages, /export const localPages: LocalPage\[\] = \[\]/);
});

test("sitemap omits redirected aliases and retired landing pages", async () => {
  const [sitemap, redirects] = await Promise.all([
    read("src/routes/sitemap[.]xml.ts"),
    read("vercel.json"),
  ]);
  const config = JSON.parse(redirects);

  for (const [source, destination] of [
    ["/physiotherapy-in-multan", "/"],
    ["/physiotherapy-clinic-in-multan", "/"],
    ["/services/home-physiotherapy", "/home-visit"],
    ["/blog/back-pain-treatment-in-multan", "/conditions/back-pain"],
    ["/blog/causes-of-back-pain", "/blog/kamar-dard-kab-serious-hota-hai"],
  ]) {
    assert.ok(sitemap.includes('"' + source + '"'), "Missing sitemap exclusion for " + source);
    assert.ok(
      config.redirects.some(
        (redirect) => redirect.source === source && redirect.destination === destination,
      ),
      "Missing redirect mapping for " + source,
    );
  }
});
