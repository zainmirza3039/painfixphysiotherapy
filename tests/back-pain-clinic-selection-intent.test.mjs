import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("back-pain clinic-selection article has a distinct comparison intent", async () => {
  const blog = await read("src/data/blog.ts");
  const map = await read("docs/seo/painfix-keyword-clusters-2026-12-17.md");
  const start = blog.indexOf('slug: "low-back-pain-physio-clinic-multan-options"');
  const end = blog.indexOf("\n  {\n    slug:", start + 1);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const article = blog.slice(start, end);

  for (const expected of [
    'title: "How to Choose a Physiotherapy Clinic for Back Pain in Multan"',
    'seoTitle: "Choose a Back Pain Physio Clinic in Multan | PainFix"',
    "Compare physiotherapy clinics in Multan for back pain",
    "When comparing physiotherapy clinics in Multan for low back pain",
    "What should I look for when choosing a physiotherapy clinic for back pain?",
  ]) {
    assert.ok(article.includes(expected), `Missing clinic-selection content: ${expected}`);
  }

  assert.ok(map.includes("Clinic-selection intent:"));
  assert.ok(map.includes("low-back-pain-physio-clinic-multan-options"));
  assert.ok(
    map.includes("do not retarget the clinic-selection article to generic treatment queries"),
  );
});
