import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("home-visit search snippet communicates the verified fee and service area", async () => {
  const [page, fees] = await Promise.all([
    read("src/routes/home-visit.tsx"),
    read("src/data/serviceFees.ts"),
  ]);

  const title = page.match(/const TITLE = "([^"]+)";/)?.[1];
  const description = page.match(/const DESCRIPTION =\s*"([^"]+)";/)?.[1];

  assert.ok(title, "home-visit title must be defined");
  assert.ok(description, "home-visit description must be defined");
  assert.ok(title.length <= 60, `title is ${title.length} characters`);
  assert.ok(description.length <= 160, `description is ${description.length} characters`);
  assert.match(title, /Home Physiotherapy in Multan/);
  assert.match(title, /Rs 2,500/);
  assert.match(description, /PKR 2,500/);
  assert.match(description, /one treatment session and travel/);
  assert.match(description, /Shalimar, Bosan Road, DHA and Wapda Town/);
  assert.match(fees, /homeVisit:\s*\{[\s\S]*?amount: 2500,[\s\S]*?displayPrice: "PKR 2,500"/);
});
