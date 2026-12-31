import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("condition directory prioritises condition discovery", async () => {
  const source = await readFile(
    new URL("../src/routes/conditions.index.tsx", import.meta.url),
    "utf8",
  );
  assert.match(
    source,
    /primaryAction=\{\{ href: "#condition-list", label: "Browse conditions" \}\}/,
  );
  assert.ok(source.includes('id="condition-list"'));
  assert.ok(source.includes('aria-labelledby="condition-list-heading"'));
  assert.match(source, /Choose the condition you want to understand/);
  assert.match(source, /Explore condition/);
  assert.match(source, /<PageCTA \/>/);
});

test("condition detail pages prioritise clinical information before contact actions", async () => {
  const source = await readFile(
    new URL("../src/routes/conditions.$slug.tsx", import.meta.url),
    "utf8",
  );
  assert.match(source, /showActions=\{false\}/);
  assert.match(source, /Symptoms, assessment and physiotherapy options/);
  assert.match(source, /When to seek urgent medical care/);
  assert.match(source, /<PageCTA \/>/);
});
