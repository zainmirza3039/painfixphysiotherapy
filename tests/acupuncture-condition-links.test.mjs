import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../src/data/conditions.ts", import.meta.url), "utf8");

function getConditionBlock(slug) {
  const start = source.indexOf('slug: "' + slug + '"');
  assert.notEqual(start, -1, "Missing condition: " + slug);
  const next = source.indexOf("\n  {", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
}

for (const slug of ["back-pain", "neck-pain", "knee-pain"]) {
  test("acupuncture is linked as an optional adjunct from " + slug, () => {
    assert.match(
      getConditionBlock(slug),
      /relatedServices: \[[\s\S]*?"acupuncture"/,
      "Acupuncture link missing from " + slug,
    );
  });
}
