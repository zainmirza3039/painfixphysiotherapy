import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("services directory makes browsing the primary hero action", async () => {
  const source = await read("src/routes/services.index.tsx");
  assert.match(source, /primaryAction=\{\{ href: "#service-list", label: "Browse services" \}\}/);
  assert.match(source, /id="service-list" aria-labelledby="service-list-heading"/);
  assert.match(source, /Choose a physiotherapy service/);
});

test("service cards have one discovery action instead of repeated contact buttons", async () => {
  const source = await read("src/routes/services.index.tsx");
  assert.match(source, /Explore details/);
  assert.doesNotMatch(source, /WHATSAPP_CONSULT_URL|MessageCircle|Ask about .* on WhatsApp/);
  assert.match(source, /<PageCTA \/>/);
});

test("service detail pages reserve contact actions for the page-level CTA", async () => {
  const source = await read("src/routes/services.$slug.tsx");
  assert.match(source, /showActions=\{false\}/);
  assert.match(source, /<PageCTA \/>/);
  assert.match(source, /<RelatedServices slugs=\{service\.related\} \/>/);
  assert.match(source, /<RelatedConditions slugs=\{relatedConditionSlugs\} \/>/);
  assert.match(source, /<RelatedArticles posts=\{relatedPosts\} \/>/);
});
