import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("back-pain symptom guide gives answer-first distinctions and emergency next steps", async () => {
  const route = await read("src/routes/blog.$slug.tsx");
  const data = await read("src/data/blog.ts");

  assert.match(route, /back-pain-symptom-patterns/);
  assert.match(route, /Local low-back pain/);
  assert.match(route, /Referred buttock or leg pain/);
  assert.match(route, /Possible nerve-related symptoms/);
  assert.match(route, /Emergency warning signs/);
  assert.match(data, /Kamar dard \(low back pain\) may feel like an ache or stiffness/);
});

test("lower-back exercise guide gives a safe example start and progression rules", async () => {
  const route = await read("src/routes/blog.$slug.tsx");
  const data = await read("src/data/blog.ts");

  assert.match(route, /A simple starting plan \(example, not a prescription\)/);
  assert.match(route, /one mobility exercise and one strengthening exercise/);
  assert.match(route, /5–10 minute walk/);
  assert.match(route, /2–3\s+non-consecutive days per week/);
  assert.match(route, /following day/);
  assert.match(data, /Start with one or two comfortable movements/);
});

test("comparison guide distinguishes low back pain, sciatica and disc herniation", async () => {
  const route = await read("src/routes/blog.$slug.tsx");
  const data = await read("src/data/blog.ts");

  assert.match(route, /back-pain-sciatica-disc-comparison/);
  assert.match(route, /Low back pain \(kamar dard\)/);
  assert.match(route, /Sciatica/);
  assert.match(route, /Slipped disc \(disc herniation\)/);
  assert.match(route, /MRI phrase alone does not prove/);
  assert.match(data, /Kamar dard ko English mein aam tor par low back pain kehte hain/);
  assert.match(data, /Kamar dard ko English mein kya kehte hain/);
});

test("priority back-pain articles display relevant authoritative clinical sources", async () => {
  const sourceMap = await read("src/data/clinical-sources.ts");
  const route = await read("src/routes/blog.$slug.tsx");

  for (const slug of [
    "kamar-dard-kab-serious-hota-hai",
    "best-exercises-for-lower-back-pain",
    "kamar-dard-vs-sciatica-slipped-disc-nishaniyan",
  ]) {
    assert.ok(sourceMap.includes(`"${slug}"`), `Missing source references for ${slug}`);
  }
  assert.match(sourceMap, /nice\.org\.uk\/guidance\/ng59/);
  assert.match(sourceMap, /who\.int\/publications\/i\/item\/9789240081789/);
  assert.match(
    sourceMap,
    /orthopt\.org\/content\/s\/interventions-for-the-management-of-acute-and-chronic-low-back-pain-revision-2021/,
  );
  assert.match(sourceMap, /nhs\.uk\/conditions\/sciatica/);
  assert.match(sourceMap, /nhs\.uk\/conditions\/slipped-disc/);
  assert.match(route, /Clinical evidence and further reading/);
  assert.match(route, /clinicalSources\.map/);
  assert.match(route, /citation: clinicalSources\.map/);
});

test("physiotherapy services guide answers core definition, terminology, types, safety and title questions", async () => {
  const data = await read("src/data/blog.ts");
  const index = data.indexOf('slug: "physiotherapy-services-explained-multan"');
  assert.notEqual(index, -1, "The existing physiotherapy-services URL must be retained");
  const nextRecord = data.indexOf("slug: ", index + 1);
  const record = data.slice(index, nextRecord === -1 ? undefined : nextRecord);

  assert.match(record, /What Is Physiotherapy\? Types, Benefits & Safety \| PainFix/);
  assert.match(record, /What exactly does physiotherapy do\?/);
  assert.match(record, /Is physiotherapy the same as physical therapy\?/);
  assert.match(record, /What are the three main types of physiotherapy\?/);
  assert.match(record, /Does physiotherapy have side effects\?/);
  assert.match(record, /Are physiotherapists called doctors\?/);
  assert.match(record, /musculoskeletal, neurological and cardiorespiratory physiotherapy/);
  assert.match(record, /does not mean the holder is an MBBS physician/);
  assert.match(record, /temporary muscle soreness, fatigue/i);
  assert.match(record, /updated: "2026-12-26"/);
  assert.match(record, /Which physiotherapy treatment is best for back pain\?/);
});

test("blog structured data connects static authors and reviewers to canonical profile URLs", async () => {
  const route = await read("src/routes/blog.$slug.tsx");

  assert.match(route, /"@id": `\$\{SITE_URL\}\/\$\{staticAuthor\.slug\}#person`/);
  assert.match(route, /url: `\$\{SITE_URL\}\/\$\{staticAuthor\.slug\}`/);
  assert.match(route, /"@id": `\$\{SITE_URL\}\/\$\{reviewer\.slug\}#person`/);
  assert.match(route, /url: `\$\{SITE_URL\}\/\$\{reviewer\.slug\}`/);
  assert.match(route, /"@id": `\$\{SITE_URL\}\/#clinic`/);
});

test("Dr Zain profile uses ProfilePage with a Person main entity and links his authored guides", async () => {
  const schema = await read("src/lib/doctor-seo.ts");
  const profile = await read("src/components/site/DoctorProfile.tsx");

  assert.match(schema, /"@type": "ProfilePage"/);
  assert.match(schema, /mainEntity: \{/);
  assert.match(schema, /"@type": "Person"/);
  assert.match(schema, /"@id": `\$\{url\}#person`/);
  assert.match(schema, /Doctor of Physical Therapy \(DPT\)/);
  assert.doesNotMatch(schema, /AHPC/i);
  assert.match(profile, /Patient education by Dr Zain Ul Abideen PT/);
  assert.match(profile, /kamar-dard-kab-serious-hota-hai/);
  assert.match(profile, /best-exercises-for-lower-back-pain/);
});

test("the four priority pages expose a deliberate review date in their source records", async () => {
  const data = await read("src/data/blog.ts");
  for (const slug of [
    "best-exercises-for-lower-back-pain",
    "kamar-dard-kab-serious-hota-hai",
    "kamar-dard-vs-sciatica-slipped-disc-nishaniyan",
  ]) {
    const index = data.indexOf(`slug: "${slug}"`);
    assert.notEqual(index, -1, `Missing blog record for ${slug}`);
    const nextRecord = data.indexOf("slug: ", index + 1);
    const record = data.slice(index, nextRecord === -1 ? undefined : nextRecord);
    assert.match(record, /updated: "2026-12-26"/, `Stale review date for ${slug}`);
  }
});

test("exercise guide exposes all six movements and their starting doses in one accessible summary", async () => {
  const route = await read("src/routes/blog.$slug.tsx");
  const data = await read("src/data/blog.ts");

  assert.match(route, /Kamar dard ki 6 exercises: starting repetitions/);
  for (const phrase of [
    "Pelvic tilts",
    "Cat-cow",
    "Single knee-to-chest",
    "Glute bridge",
    "Bird-dog",
    "Dead bug",
    "8–12 repetitions",
    "6–10 repetitions",
    "5–8 per side",
  ]) {
    assert.ok(route.includes(phrase), "Missing exercise summary detail: " + phrase);
  }
  assert.match(data, /These are examples, not a fixed prescription/);
});

test("Dr Zain profile and authored articles share stable Person and BlogPosting entity identifiers", async () => {
  const profileSchema = await read("src/lib/doctor-seo.ts");
  const articleSchema = await read("src/routes/blog.$slug.tsx");

  assert.match(profileSchema, /subjectOf: \[/);
  assert.ok(profileSchema.includes("kamar-dard-kab-serious-hota-hai#article"));
  assert.ok(profileSchema.includes("best-exercises-for-lower-back-pain#article"));
  assert.ok(profileSchema.includes('author: { "@id": `${url}#person` }'));
  assert.ok(articleSchema.includes('"@id": `${SITE_URL}${path}#article`'));
});
