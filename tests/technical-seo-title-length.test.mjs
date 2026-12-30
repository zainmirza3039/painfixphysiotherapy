import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("all titles identified by the November technical audit are within 60 characters", async () => {
  const cases = [
    ["src/routes/fitness-assessment.tsx", "Free Fitness Assessment in Multan | PainFix"],
    ["src/routes/health-calculators.tsx", "Free Health Calculators | PainFix Multan"],
    ["src/routes/privacy.tsx", "Privacy & Cookie Policy | PainFix Multan"],
    ["src/routes/terms.tsx", "Terms of Service & Medical Disclaimer | PainFix"],
    ["src/data/services.ts", "Exercise Therapy in Multan | PainFix"],
  ];

  for (const [path, expectedTitle] of cases) {
    const source = await read(path);
    assert.ok(source.includes(expectedTitle), path + " should use the concise title");
    assert.ok(expectedTitle.length <= 60, path + " title must stay within 60 characters");
  }
});

test("titles flagged by the 30 November crawl are concise", async () => {
  const blog = await read("src/data/blog.ts");
  const conditions = await read("src/data/conditions.ts");
  const services = await read("src/data/services.ts");
  const categoryRoute = await read("src/routes/blog.category.$category.tsx");

  for (const [source, title] of [
    [blog, "Balance Disorders & Fall Prevention | PainFix"],
    [blog, "Electrotherapy: TENS & Ultrasound | PainFix"],
    [conditions, "Frozen Shoulder in Multan | PainFix Physiotherapy"],
    [conditions, "Plantar Fasciitis in Multan | PainFix Physiotherapy"],
    [conditions, "Vertigo & Balance Physiotherapy in Multan | PainFix"],
    [conditions, "Recovery After Surgery: Rehab Guide | PainFix"],
    [services, "Pain Management in Multan | PainFix Physiotherapy"],
    [services, "Post-Surgical Rehab in Multan | PainFix Physio"],
    [services, "Posture Assessment in Multan | PainFix Physio"],
    [services, "Stroke Rehabilitation in Multan | PainFix Physio"],
  ]) {
    assert.ok(source.includes(title), "Missing concise title: " + title);
    assert.ok(title.length <= 60, "Title exceeds 60 characters: " + title);
  }

  assert.ok(categoryRoute.includes("title: `${category.name} | PainFix Blog`,"));
});

test("the homepage title targets the primary local commercial query", async () => {
  const homepage = await read("src/routes/index.tsx");
  assert.ok(
    homepage.includes(
      'const TITLE = "Best Physiotherapist in Multan | PainFix Physiotherapy Clinic"',
    ),
  );
});


test("service and condition metadata stay within concise title and description limits", async () => {
  const services = await read("src/data/services.ts");
  const conditions = await read("src/data/conditions.ts");
  for (const [name, source] of [
    ["services", services],
    ["conditions", conditions],
  ]) {
    const titles = [...source.matchAll(/metaTitle:\\s*"([^"]+)"/g)].map(
      (match) => match[1],
    );
    const descriptions = [...source.matchAll(/metaDescription:\\s*"([^"]+)"/g)].map(
      (match) => match[1],
    );
    assert.ok(titles.length > 0, name + " should define SEO titles");
    assert.ok(descriptions.length > 0, name + " should define meta descriptions");
    for (const title of titles) {
      assert.ok(
        title.length <= 60,
        name + " title exceeds 60 characters: " + title,
      );
    }
    for (const description of descriptions) {
      assert.ok(
        description.length <= 160,
        name + " description exceeds 160 characters: " + description,
      );
    }
  }
});
