import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);

test("homepage meta description is concise and accurately identifies the clinic and service scope", async () => {
  const homepage = await readFile(new URL("src/routes/index.tsx", repo), "utf8");
  const match = homepage.match(/const DESCRIPTION =\s*"([^"]+)";/);
  assert.ok(match, "homepage DESCRIPTION constant should exist");
  assert.ok(match[1].length <= 160, `description is ${match[1].length} characters`);
  assert.match(match[1], /physiotherapy options in Multan/);
  assert.equal(
    match[1],
    "Searching for the best physiotherapy options in Multan? PainFix offers tailored treatment for back pain, sports injuries, and more. Book your appointment today!",
  );
});
