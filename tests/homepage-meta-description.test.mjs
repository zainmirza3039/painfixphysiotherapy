import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);

test("homepage meta description is concise and accurately identifies the clinic and service scope", async () => {
  const homepage = await readFile(new URL("src/routes/index.tsx", repo), "utf8");
  const match = homepage.match(/const DESCRIPTION =\s*"([^"]+)";/);
  assert.ok(match, "homepage DESCRIPTION constant should exist");
  assert.ok(match[1].length <= 160, `description is ${match[1].length} characters`);
  assert.match(match[1], /physiotherapist in Multan/);
  assert.match(match[1], /DPT-led assessment/);
  assert.match(match[1], /clinic appointments and home visits/);
  assert.match(match[1], /clear fees\. Request an appointment/);
});
