import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { conditions } from "../src/data/conditions.ts";

const bySlug = (slug) => {
  const condition = conditions.find((item) => item.slug === slug);
  assert.ok(condition, `Expected condition page data for ${slug}`);
  return condition;
};

test("priority condition pages use distinct Multan-focused metadata and local-language search phrasing", () => {
  const cases = [
    ["back-pain", /back pain/i, /kamar dard/i],
    ["neck-pain", /neck pain/i, /gardan dard/i],
    ["sciatica", /sciatica/i, /kamar se tang/i],
    ["knee-pain", /knee pain/i, /ghutno ke dard/i],
    ["stroke-rehabilitation", /stroke/i, /falij/i],
    ["cervical-radiculopathy", /cervical radiculopathy/i, /gardan ki nas/i],
  ];

  for (const [slug, primary, localPhrase] of cases) {
    const condition = bySlug(slug);
    assert.match(condition.metaTitle, /Multan/);
    assert.match(condition.metaDescription, primary);
    assert.match(condition.metaDescription, localPhrase);
  }
});

test("stroke and frozen-shoulder copy avoids unsafe or guaranteed recovery claims", () => {
  const stroke = bySlug("stroke-rehabilitation");
  const frozen = bySlug("frozen-shoulder");
  const strokeText = [
    ...stroke.intro,
    ...stroke.whenToSee,
    ...stroke.howWeTreat,
    stroke.recovery,
    ...stroke.faqs.flatMap((faq) => [faq.q, faq.a]),
  ]
    .join(" ")
    .toLowerCase();
  const frozenText = [
    ...frozen.intro,
    ...frozen.howWeTreat,
    frozen.recovery,
    ...frozen.faqs.flatMap((faq) => [faq.q, faq.a]),
  ]
    .join(" ")
    .toLowerCase();

  assert.match(strokeText, /medically stable/);
  assert.match(strokeText, /timing and dose/);
  assert.match(strokeText, /no fixed timeline/);
  assert.doesNotMatch(strokeText, /early and consistent rehabilitation gives the best outcomes/);
  assert.match(frozenText, /irritability/);
  assert.match(frozenText, /cannot guarantee/);
  assert.doesNotMatch(frozenText, /physiotherapy speeds recovery/);
});

test("cervical radiculopathy copy does not promise mechanical nerve decompression", () => {
  const condition = bySlug("cervical-radiculopathy");
  const text = [
    ...condition.intro,
    ...condition.howWeTreat,
    condition.recovery,
    ...condition.faqs.flatMap((faq) => [faq.q, faq.a]),
  ]
    .join(" ")
    .toLowerCase();

  assert.match(text, /neurological/);
  assert.match(text, /manual therapy only when appropriate/);
  assert.match(text, /progressive weakness/);
  assert.doesNotMatch(text, /treatment relieves the pressure/);
  assert.doesNotMatch(text, /manual therapy to reduce compression/);
});

test("condition page heading hierarchy names the condition and local treatment intent", async () => {
  const route = await readFile(
    new URL("../src/routes/conditions.$slug.tsx", import.meta.url),
    "utf8",
  );
  assert.match(route, /Symptoms, assessment and physiotherapy options for \{c\.title\}/);
  assert.match(route, /Symptoms of \$\{condition\}/);
  assert.match(route, /Physiotherapy treatment for \$\{condition\} in Multan/);
});
