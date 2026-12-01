import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("blog archive lists featured articles once and keeps search results complete", async () => {
  const route = await read("src/routes/blog.index.tsx");

  assert.match(route, /featuredPosts\(\)\.slice\(0, 3\)/);
  assert.match(route, /new Set\(featured\.map\(\(post\) => post\.slug\)\)/);
  assert.match(
    route,
    /query \? filtered : filtered\.filter\(\(post\) => !featuredSlugs\.has\(post\.slug\))/,
  );
  assert.match(route, /\{latest\.map\(\(p, i\) =>/);
  assert.doesNotMatch(route, /popularPosts|Popular Articles|readingMinutes/);
});
