import assert from "node:assert/strict";
import test from "node:test";
import { services } from "../src/data/services.ts";

const bySlug = (slug) => {
  const service = services.find((item) => item.slug === slug);
  assert.ok(service, `Expected service page data for ${slug}`);
  return service;
};

const allCopy = (service) =>
  [
    service.tagline,
    ...service.overview,
    ...service.benefits,
    ...service.process.map((step) => step.description),
    ...service.faqs.flatMap((faq) => [faq.q, faq.a]),
  ]
    .join(" ")
    .toLowerCase();

test("manual therapy page avoids guaranteed effects and fixed session promises", () => {
  const text = allCopy(bySlug("manual-therapy"));
  assert.match(text, /effects vary/);
  assert.match(text, /adjunct/);
  assert.doesNotMatch(text, /immediate reduction in pain/);
  assert.doesNotMatch(text, /faster recovery from injury/);
  assert.doesNotMatch(text, /3–6 sessions/);
});

test("electrotherapy page distinguishes modalities and avoids healing guarantees", () => {
  const service = bySlug("electrotherapy");
  const text = allCopy(service);
  assert.match(text, /short-term pain modulation/);
  assert.match(text, /modality/);
  assert.doesNotMatch(text, /faster tissue healing/);
  assert.doesNotMatch(text, /reduced inflammation and swelling/);
  assert.doesNotMatch(text, /cure on its own/);
});

test("stroke rehabilitation page avoids blanket early-intensity and outcome claims", () => {
  const text = allCopy(bySlug("stroke-rehabilitation"));
  assert.match(text, /medically stable/);
  assert.match(text, /timing and dose/);
  assert.match(text, /no fixed timeline or outcome/);
  assert.doesNotMatch(text, /early rehabilitation leads to better recovery/);
  assert.doesNotMatch(text, /therapy over months gives the best results/);
});

test("post-surgical rehabilitation page defers timing and progression to surgical precautions", () => {
  const text = allCopy(bySlug("post-surgical-rehabilitation"));
  assert.match(text, /surgeon's protocol/);
  assert.match(text, /timing varies by operation/);
  assert.doesNotMatch(text, /return to your normal life sooner/);
  assert.doesNotMatch(text, /early, safe movement improves outcomes/);
});

test("pain and posture pages avoid root-cause and prevention guarantees", () => {
  const pain = allCopy(bySlug("pain-management"));
  const posture = allCopy(bySlug("posture-ergonomic-assessment"));
  assert.match(pain, /response varies/);
  assert.doesNotMatch(pain, /treats the root cause/);
  assert.doesNotMatch(pain, /lasting, drug-free relief/);
  assert.match(posture, /posture alone does not explain/);
  assert.doesNotMatch(posture, /significantly reduces strain and pain/);
  assert.doesNotMatch(posture, /prevents recurring pain/);
});
