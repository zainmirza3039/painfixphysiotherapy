import assert from "node:assert/strict";
import test from "node:test";
import { blogPosts } from "../src/data/blog.ts";
import { conditions, getConditionPageData } from "../src/data/conditions.ts";

const post = (slug) => {
  const found = blogPosts.find((item) => item.slug === slug);
  assert.ok(found, `Expected article slug to remain available: ${slug}`);
  return found;
};

const articleText = (slug) => {
  const item = post(slug);
  return [
    item.quickAnswer,
    item.excerpt,
    ...item.sections.flatMap((section) => [
      section.heading ?? "",
      ...section.paragraphs,
      ...(section.list ?? []),
    ]),
    ...item.faqs.flatMap((faq) => [faq.q, faq.a]),
    ...item.keyTakeaways,
  ].join(" ");
};

test("P3.1 articles retain their SEO slugs and updated dates", () => {
  const slugs = [
    "how-physiotherapy-helps-sciatica",
    "disc-herniation-treatment",
    "can-physiotherapy-avoid-surgery",
    "bells-palsy-physiotherapy",
    "is-hijama-safe-benefits-and-precautions",
    "acl-rehabilitation",
    "rotator-cuff-rehabilitation",
    "frozen-shoulder-recovery-timeline",
    "pediatric-physiotherapy-guide",
    "home-physiotherapy-benefits",
    "office-ergonomics",
    "postnatal-physiotherapy",
    "electrotherapy-in-physiotherapy",
  ];

  for (const slug of slugs) {
    assert.equal(post(slug).updated, "2026-11-12", `Unexpected update date for ${slug}`);
  }
});

test("Disc-herniation copy retains non-surgical recovery without repositioning claims", () => {
  const text = articleText("disc-herniation-treatment").toLowerCase();
  assert.match(text, /improve without surgery/);
  assert.match(text, /rather than mechanically repositioning the disc/);
  assert.match(text, /cauda equina/);
  assert.doesNotMatch(text, /most slipped discs heal without surgery/);
});

test("Bell's palsy copy prioritises urgent assessment and eye protection", () => {
  const text = articleText("bells-palsy-physiotherapy").toLowerCase();
  assert.match(text, /exclude stroke/);
  assert.match(text, /within 72 hours/);
  assert.match(text, /eye protection/);
  assert.match(text, /facial rehabilitation may be considered as an adjunct/);
});

test("Hijama copy describes wet-cupping risks without calling it generally safe", () => {
  const text = articleText("is-hijama-safe-benefits-and-precautions").toLowerCase();
  assert.match(text, /blood-loss anaemia/);
  assert.match(text, /infection/);
  assert.match(text, /skin incisions and blood loss/);
  assert.doesNotMatch(text, /hijama is generally safe/);
});

test("Electrotherapy claims are specific to modality and condition", () => {
  const text = articleText("electrotherapy-in-physiotherapy").toLowerCase();
  assert.match(text, /not recommended by nice for low back pain or sciatica/);
  assert.match(text, /never replace/);
  assert.doesNotMatch(text, /electrotherapy.*support healing/);
});

test("ACL and rotator-cuff guidance avoids fixed recovery promises", () => {
  const acl = articleText("acl-rehabilitation").toLowerCase();
  const cuff = articleText("rotator-cuff-rehabilitation").toLowerCase();
  assert.match(acl, /time alone is not enough/);
  assert.match(acl, /psychological readiness/);
  assert.match(cuff, /partial-thickness tears/);
  assert.match(cuff, /full-thickness tears/);
  assert.doesNotMatch(cuff, /improvement usually comes within 8–12 weeks/);
});

test("Frozen-shoulder, paediatric and postnatal guidance is individualised", () => {
  const frozen = articleText("frozen-shoulder-recovery-timeline").toLowerCase();
  const paediatric = articleText("pediatric-physiotherapy-guide").toLowerCase();
  const postnatal = articleText("postnatal-physiotherapy").toLowerCase();
  assert.match(frozen, /duration varies considerably/);
  assert.match(frozen, /irritability/);
  assert.match(paediatric, /milestone checklists are not diagnostic/);
  assert.match(postnatal, /individualised and symptom-based/);
  assert.match(postnatal, /does not need to close completely/);
});

test("Home-physiotherapy and ergonomics copy avoids universal prescriptions", () => {
  const home = articleText("home-physiotherapy-benefits").toLowerCase();
  const office = articleText("office-ergonomics").toLowerCase();
  assert.match(home, /not automatically equivalent to clinic care/);
  assert.match(home, /available equipment may differ from a clinic/);
  assert.match(office, /no universal break interval/);
  assert.doesNotMatch(office, /elbows at about 90 degrees/);
});

test("Condition route loader returns serializable data without Lucide component references", () => {
  for (const condition of conditions) {
    const pageData = getConditionPageData(condition.slug);
    assert.ok(pageData, `Expected page data for ${condition.slug}`);
    assert.equal(
      "icon" in pageData,
      false,
      `Lucide icon must not be serialized for ${condition.slug}`,
    );
    assert.equal(pageData.slug, condition.slug);
  }
});

test("Canonical back-pain condition page prioritises active rehabilitation and preserves home-visit information", () => {
  const item = conditions.find((condition) => condition.slug === "back-pain");
  assert.ok(item, "Expected the canonical back-pain condition page");
  const text = [...item.intro, ...item.howWeTreat, ...item.faqs.flatMap((faq) => [faq.q, faq.a])]
    .join(" ")
    .toLowerCase();
  assert.match(text, /manual therapy.*alongside active rehabilitation/);
  assert.match(text, /graded trunk, hip and lower-limb strengthening/);
  assert.match(text, /home physiotherapy visits across multan/);
  assert.match(text, /clinician availability/);
});

test("Surgery-avoidance copy does not generalise outcomes across diagnoses", () => {
  const text = articleText("can-physiotherapy-avoid-surgery").toLowerCase();
  assert.match(text, /evidence and alternatives differ between lumbar disc herniation/);
  assert.match(text, /no universal trial duration/);
  assert.doesNotMatch(text, /outcomes comparable to surgery in most patients/);
});

test("Cervical radiculopathy guidance avoids universal traction and recovery promises", () => {
  const text = articleText("cervical-radiculopathy-treatment").toLowerCase();
  assert.match(text, /gardan ki nas dabne ka ilaj/);
  assert.match(text, /shoulder disorders, peripheral nerve entrapment/);
  assert.match(text, /traction is not suitable for everyone/);
  assert.match(text, /manual therapy may be considered as an adjunct/);
  assert.match(text, /progressive arm or hand weakness/);
  assert.match(text, /spinal-cord involvement/);
  assert.match(text, /fixed 6–12 week recovery promise is not appropriate/);
  assert.doesNotMatch(text, /most cases respond well to physiotherapy/);
  assert.doesNotMatch(text, /most people improve substantially within 6–12 weeks/);
  assert.doesNotMatch(text, /treatment relieves the pressure/);
});

test("Legacy causes article is consolidated into the current symptom and red-flag guide", () => {
  assert.equal(
    blogPosts.some((item) => item.slug === "causes-of-back-pain"),
    false,
    "The retired causes article must not remain in the blog archive or sitemap",
  );
  const item = post("kamar-dard-kab-serious-hota-hai");
  const content = [
    item.quickAnswer,
    ...item.sections.flatMap((section) => [section.heading ?? "", ...section.paragraphs]),
  ]
    .join(" ")
    .toLowerCase();
  assert.match(content, /possible contributors/);
  assert.match(content, /joint or disc-related pain/);
  assert.match(content, /nerve irritation/);
});

test("Back-pain symptoms article surfaces the causes query without changing its intent", () => {
  const item = post("kamar-dard-kab-serious-hota-hai");
  assert.equal(item.updated, "2026-12-26");
  assert.equal(item.sections[0].heading, "Kamar dard ki common wajah kya ho sakti hain?");
  assert.match(
    item.sections[0].paragraphs.join(" ").toLowerCase(),
    /muscle|joint|disc-related pain|nerve irritation/,
  );
  assert.match(item.faqs[0].q, /kamar dard ki wajah/i);
  assert.match(item.faqs[0].a, /sirf symptoms se exact cause confirm nahi hota/i);
  assert.match(item.faqs[1].q, /emergency warning signs/i);
});
