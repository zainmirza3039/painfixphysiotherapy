import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("clinic schema does not hard-code a stale clinician roster", async () => {
  const root = await read("src/routes/__root.tsx");
  assert.doesNotMatch(root, /employee:\s*\[/);
  assert.match(root, /"@type": \["MedicalClinic", "LocalBusiness"\]/);
});

test("team directory structured data is generated from currently published profiles", async () => {
  const [team, llms] = await Promise.all([
    read("src/routes/our-team.tsx"),
    read("public/llms.txt"),
  ]);
  assert.match(team, /head:\s*\(\{ loaderData \}\)/);
  assert.match(team, /"@type": "ItemList"/);
  assert.match(team, /\(loaderData \?\? \[\]\)\.map/);
  assert.match(team, /toClinicianView\(profile\)/);
  assert.match(team, /worksFor: \{ "@id": \x60\$\{SITE_URL\}\/\#clinic\x60 \}/);
  assert.match(llms, /published clinician roster can change/i);
  assert.match(llms, /https:\/\/painfixphysiotherapy\.com\/our-team/);
  assert.doesNotMatch(llms, /Dr\. Fatima Iqbal, DPT/);
});
