import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("exercise video library uses selected, named YouTube demonstrations", async () => {
  const component = await read("src/components/site/ExerciseVideoLibrary.tsx");
  for (const id of [
    "RZi6di5IjW8",
    "HXSZHLGNSyU",
    "1UVIT5G1R2k",
    "g_BYB0R-4Ws",
  ]) {
    assert.ok(component.includes(id), `Expected selected YouTube video ${id}`);
  }
  assert.match(component, /youtube-nocookie\.com\/embed/);
  assert.match(component, /loading="lazy"/);
  assert.match(component, /Watch on YouTube/);
  assert.match(component, /Nottingham University Hospitals NHS Trust/);
  assert.match(component, /Hospital for Special Surgery/);
  assert.match(component, /Children's Hospital Colorado/);
});

test("lower-back pain article retains its GIF guide and adds contextual video groups", async () => {
  const article = await read("src/routes/blog.$slug.tsx");
  const gallery = await read("src/components/site/LowerBackExerciseGallery.tsx");
  assert.match(article, /<LowerBackExerciseGallery \/>/);
  assert.match(article, /<ExerciseVideoGroup type="mobility" \/>/);
  assert.match(article, /<ExerciseVideoGroup type="strengthening" \/>/);
  assert.match(article, /to="\/exercise-library"/);
  assert.match(gallery, /Pelvic tilts/);
  assert.match(gallery, /loading="lazy"/);
});

test("exercise library page has canonical metadata and clinical safety context", async () => {
  const route = await read("src/routes/exercise-library.tsx");
  assert.match(route, /createFileRoute\("\/exercise-library"\)/);
  assert.match(route, /pageMeta/);
  assert.match(route, /canonical\(path\)/);
  assert.match(route, /CollectionPage/);
  assert.match(route, /not individual exercise prescriptions/);
});
