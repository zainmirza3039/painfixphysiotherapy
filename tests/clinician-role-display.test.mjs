import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("Dr Fatima Iqbal's public profile identifies her clinical role separately from her degree", async () => {
  const team = await read("src/data/team.ts");
  const start = team.indexOf('name: "Dr. Fatima Iqbal"');
  const end = team.indexOf("\n  },", start);
  assert.notEqual(start, -1);
  assert.notEqual(end, -1);
  const profile = team.slice(start, end);

  assert.match(profile, /fullName: "Dr\. Fatima Iqbal PT"/);
  assert.match(profile, /role: "Clinical Physiotherapist"/);
  assert.match(profile, /credentials: "DPT \(Doctor of Physical Therapy\)"/);
});
