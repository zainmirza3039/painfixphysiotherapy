import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("article keeps one related-articles module in the approved sidebar", async () => {
  const source = await readFile(new URL("../src/routes/blog.$slug.tsx", import.meta.url), "utf8");
  assert.equal((source.match(/Related Articles/g) ?? []).length, 1);
  assert.match(source, /overflow-hidden rounded-xl border border-border bg-card/);
  assert.match(source, /<AuthorCard/);
  assert.match(source, /data-cta-location="sidebar"/);
  assert.match(source, /data-cta-location="article-bottom"/);
});

test("article reading structure retains quick answer, section navigation and clinical sources", async () => {
  const source = await readFile(new URL("../src/routes/blog.$slug.tsx", import.meta.url), "utf8");
  assert.match(source, /Quick Answer/);
  assert.match(source, /aria-label="In this article"/);
  assert.match(source, /clinicalSources\.map\(\(source\)/);
  assert.match(source, /Medical disclaimer/);
});
