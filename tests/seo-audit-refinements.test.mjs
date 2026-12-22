import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);

test("homepage hero description remains unchanged", async () => {
  const source = await readFile(new URL("src/components/site/Hero.tsx", repo), "utf8");
  assert.match(
    source,
    /Physiotherapy for back and neck pain, sciatica, sports injuries and stroke/,
  );
  assert.match(
    source,
    /rehabilitation at our Shalimar Colony clinic in Multan\. Care starts with an individual\s+assessment\./,
  );
});

test("shared route metadata supplies branded Open Graph and Twitter images by default", async () => {
  const source = await readFile(new URL("src/lib/seo.ts", repo), "utf8");
  assert.match(source, /const socialImage = image \?\? `\$\{SITE_URL\}\/painfix-logo\.png`/);
  assert.match(source, /property: "og:image", content: socialImage/);
  assert.match(source, /name: "twitter:image", content: socialImage/);
  assert.match(source, /property: "og:image:alt"/);
});

test("team page aligns its main heading with its local search title and adds substantive care information", async () => {
  const source = await readFile(new URL("src/routes/our-team.tsx", repo), "utf8");
  assert.match(source, /const TITLE = "Our Physiotherapy Team in Multan \| PainFix"/);
  assert.match(source, /title="Our Physiotherapy Team in Multan"/);
  assert.match(source, /How our physiotherapy team approaches care/);
  assert.match(source, /relevant medical background, movement/);
  assert.match(source, /further\s+medical assessment or referral may be recommended/);
});
