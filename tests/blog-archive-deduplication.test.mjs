import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("blog archive lists featured articles once and keeps search results complete", async () => {
  const route = await read("src/routes/blog.index.tsx");

  assert.ok(route.includes("featuredPosts().slice(0, 3)"));
  assert.ok(route.includes("new Set(featured.map((post) => post.slug))"));
  const deduplicatedLatestExpression =
    "query ? filtered : filtered.filter((post) => !featuredSlugs.has(post.slug))";
  assert.ok(route.includes(deduplicatedLatestExpression));
  assert.ok(route.includes("{latest.map((p, i) =>"));
  assert.doesNotMatch(route, /popularPosts|Popular Articles|readingMinutes/);
});
