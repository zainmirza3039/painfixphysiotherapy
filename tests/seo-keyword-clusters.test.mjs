import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("GSC-led back-pain clusters use distinct query intent and accurate snippets", async () => {
  const blog = await read("src/data/blog.ts");
  const exerciseStart = blog.indexOf('slug: "best-exercises-for-lower-back-pain"');
  const symptomsStart = blog.indexOf('slug: "kamar-dard-kab-serious-hota-hai"');
  const exercise = blog.slice(exerciseStart, symptomsStart);
  const symptomsEnd = blog.indexOf('slug: "safe-kamar-dard-exercises"', symptomsStart);
  const symptoms = blog.slice(symptomsStart, symptomsEnd);

  assert.match(exercise, /title: "Kamar Dard Ki 6 Exercises: Reps, Form & Safety"/);
  assert.match(exercise, /seoTitle: "Kamar Dard Ki Exercise: 6 Easy Moves with Reps \\| PainFix"/);
  assert.match(
    exercise,
    /metaDescription:\s+"Kamar dard ki exercise: 6 practical movements for lower back pain/,
  );
  assert.match(exercise, /excerpt:\s+"Learn six practical exercises for kamar dard/);
  assert.match(exercise, /Kamar dard ki exercise: 6 movements with reps/);
  assert.match(symptoms, /seoTitle: "Kamar Dard Symptoms: Wajah, Causes & Red Flags \| PainFix"/);
  assert.match(symptoms, /Kamar dard ki wajah, symptoms aur red flags/);
  assert.match(symptoms, /Kamar dard ki wajah kya ho sakti hai\?/);
});

test("home-visit snippet targets home visit intent without changing its primary page title", async () => {
  const route = await read("src/routes/home-visit.tsx");
  assert.match(route, /const TITLE = "Home Physiotherapy in Multan \| PainFix Clinic"/);
  assert.match(route, /Home visit physiotherapy in Multan for PKR 2,500/);
  assert.match(route, /canonical\("\/home-visit"\)/);
});

test("keyword cluster document records one owner for core query intents", async () => {
  const map = await read("docs/seo/painfix-keyword-clusters-2026-12-17.md");
  assert.match(map, /Local commercial discovery — homepage/);
  assert.match(map, /kamar dard ki exercise/);
  assert.match(map, /kamar dard symptoms/);
  assert.match(map, /gardan ki exercise/);
  assert.match(map, /home visit physiotherapy in Multan/);
  assert.match(map, /No new URLs, redirects, profile changes/);
});
