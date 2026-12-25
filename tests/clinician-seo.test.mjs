import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);

test("Dr Zain profile metadata uses the requested PT public name while retaining his DPT qualification", async () => {
  const source = await readFile(new URL("src/lib/doctor-seo.ts", repo), "utf8");
  assert.match(source, /isZainProfile = doc\.slug === "dr-zain-ul-abideen-pt-multan"/);
  assert.match(source, /Dr Zain Ul Abideen PT, Physiotherapist in Multan \| PainFix/);
  assert.ok(
    source.includes(
      "Dr Zain Ul Abideen PT is Founder & Head Physiotherapist at PainFix in Multan. View his DPT profile, clinical focus, rehabilitation approach and patient education guides.",
    ),
  );
  assert.doesNotMatch(source, /Dr\. Zain Ul Abideen, DPT \| PainFix Multan/);
  assert.doesNotMatch(source, /trusted physiotherapist|leading physiotherapist/);
});

test("Dr Jalal profile metadata reflects his PT public name and retains the DPT qualification", async () => {
  const source = await readFile(new URL("src/lib/doctor-seo.ts", repo), "utf8");
  assert.match(source, /isJalalProfile = doc\.slug === "dr-jalal-ud-din-pt-multan"/);
  assert.match(source, /Dr\. Jalal Ud Din PT \| DPT Physiotherapist in Multan/);
  assert.match(
    source,
    /Dr\. Jalal Ud Din PT is a DPT-qualified Clinical Physiotherapist at PainFix in Multan/,
  );
});

test("public physiotherapist structured data uses Person rather than Physician", async () => {
  const source = await readFile(new URL("src/lib/doctor-seo.ts", repo), "utf8");
  assert.match(source, /"@type": "Person"/);
  assert.doesNotMatch(source, /"@type": onlineOnly \? "Person" : "Physician"/);
  assert.doesNotMatch(source, /medicalSpecialty: "Physiotherapy"/);
  assert.match(source, /makesOffer/);
  assert.match(source, /Online video physiotherapy consultation/);
});

test("clinician Person schema includes the same description used in page metadata", async () => {
  const source = await readFile(new URL("src/lib/doctor-seo.ts", repo), "utf8");
  assert.match(source, /description: metaDescription/);
  assert.match(source, /meta: pageMeta\(\{[\s\S]*?description: metaDescription/);
});
