import assert from "node:assert/strict";
import test from "node:test";
import { conditions, getCondition } from "../src/data/conditions.ts";

test("condition coverage includes tennis elbow and Bell's palsy", () => {
  const tennisElbow = getCondition("tennis-elbow");
  const bellsPalsy = getCondition("bells-palsy");

  assert.ok(tennisElbow);
  assert.ok(bellsPalsy);
  assert.equal(conditions.filter((condition) => condition.slug === "tennis-elbow").length, 1);
  assert.equal(conditions.filter((condition) => condition.slug === "bells-palsy").length, 1);
});

test("new condition pages have distinct local metadata and useful clinical sections", () => {
  for (const slug of ["tennis-elbow", "bells-palsy"]) {
    const condition = getCondition(slug);
    assert.ok(condition);
    assert.match(condition.metaTitle, /Multan/);
    assert.match(condition.metaDescription, /Multan/);
    assert.ok(condition.intro.length >= 2);
    assert.ok(condition.symptoms.length >= 4);
    assert.ok(condition.whenToSee.length >= 3);
    assert.ok(condition.howWeTreat.length >= 4);
    assert.ok(condition.faqs.length >= 4);
  }
});

test("Bell's palsy page distinguishes possible stroke and flags eye protection", () => {
  const condition = getCondition("bells-palsy");
  assert.ok(condition);
  const copy = [
    ...condition.intro,
    ...condition.whenToSee,
    ...condition.howWeTreat,
    condition.urgentWarning ?? "",
    ...condition.faqs.flatMap((faq) => [faq.q, faq.a]),
  ]
    .join(" ")
    .toLowerCase();

  assert.match(copy, /stroke/);
  assert.match(copy, /emergency/);
  assert.match(copy, /eye protection/);
  assert.doesNotMatch(copy, /guaranteed complete recovery/);
});

test("Tennis elbow page avoids guaranteed cure and fixed recovery promises", () => {
  const condition = getCondition("tennis-elbow");
  assert.ok(condition);
  const copy = [
    ...condition.intro,
    ...condition.howWeTreat,
    condition.recovery,
    ...condition.faqs.flatMap((faq) => [faq.q, faq.a]),
  ]
    .join(" ")
    .toLowerCase();

  assert.match(copy, /progressive/);
  assert.match(copy, /load/);
  assert.match(copy, /manual therapy/);
  assert.doesNotMatch(copy, /guaranteed cure/);
  assert.doesNotMatch(copy, /fixed recovery date/);
});
