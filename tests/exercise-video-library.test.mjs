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
    "mgqvn7KoA1A",
    "YYExBDkFzcY",
    "EffqyD8Dc2M",
    "oyMxWUWNou8",
    "7u3nFDfQgDw",
    "qmYnoC0G9EQ",
    "3GbpbuwcWDk",
    "BM0P-iLSlbs",
    "ivyANgfRbdE",
    "n8s-8KtfgFM",
    "og33hoO-8AQ",
    "1dHe_kQV00A",
    "24P7cTOjsVM",
    "7TAslg8p2Vo",
    "YLo7hF-fU-A",
    "F8_ME4VwTiw",
    "KbmWLB9ATjs",
    "PGVngcPArzc",
    "1tuC05eMScU",
    "C_3phB93rvI",
    "DTYRUhstVdY",
  ]) {
    assert.ok(component.includes(id), `Expected selected YouTube video ${id}`);
  }
  assert.match(component, /youtube-nocookie\.com\/embed/);
  assert.match(component, /loading="lazy"/);
  assert.match(component, /Watch on YouTube/);
  assert.match(component, /Nottingham University Hospitals NHS Trust/);
  assert.match(component, /Hospital for Special Surgery/);
  assert.match(component, /Children's Hospital Colorado/);
  assert.match(component, /getExerciseVideosForArticle/);
  assert.match(component, /articleVideoIds/);
  assert.match(component, /safetyNote/);
  for (const slug of [
    "best-exercises-for-neck-pain",
    "how-physiotherapy-helps-sciatica",
    "frozen-shoulder-recovery-timeline",
    "knee-pain-after-walking",
    "plantar-fasciitis-treatment",
    "stroke-rehabilitation-guide",
    "rotator-cuff-rehabilitation",
    "postnatal-physiotherapy",
    "bells-palsy-physiotherapy",
    "physiotherapy-for-elderly",
    "disc-herniation-treatment",
    "whiplash-injury",
    "text-neck-pain-from-mobile-phones",
    "cervical-radiculopathy-treatment",
    "safe-kamar-dard-exercises",
    "office-back-pain-movement-breaks-multan",
  ]) {
    assert.ok(component.includes(`"${slug}"`), `Expected article mapping for ${slug}`);
  }
});

test("lower-back pain article retains its GIF guide and adds contextual video groups", async () => {
  const article = await read("src/routes/blog.$slug.tsx");
  const gallery = await read("src/components/site/LowerBackExerciseGallery.tsx");
  assert.match(article, /<LowerBackExerciseGallery \/>/);
  assert.match(article, /<ExerciseVideoGroup type="mobility" \/>/);
  assert.match(article, /<ExerciseVideoGroup type="strengthening" \/>/);
  assert.match(article, /getExerciseVideosForArticle\(\s*post\.slug,/);
  assert.match(article, /<ArticleExerciseVideos videos=\{articleExerciseVideos\} \/>/);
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
  const component = await read("src/components/site/ExerciseVideoLibrary.tsx");
  assert.match(component, /not individual exercise\s+prescriptions/);
  assert.match(route, /do not diagnose the cause of pain/);
});

test("every blog category receives a topic-matched related video, including non-exercise articles", async () => {
  const component = await read("src/components/site/ExerciseVideoLibrary.tsx");
  const article = await read("src/routes/blog.$slug.tsx");

  for (const category of [
    "back-pain",
    "neck-pain",
    "sciatica",
    "frozen-shoulder",
    "knee-pain",
    "sports-injuries",
    "stroke-rehabilitation",
    "posture",
    "exercise-therapy",
    "manual-therapy",
    "electrotherapy",
    "home-physiotherapy",
    "pediatric-physiotherapy",
    "neurological-rehabilitation",
    "elderly-care",
    "womens-health",
    "sports-performance",
    "recovery-tips",
    "patient-education",
    "hijama",
  ]) {
    assert.ok(component.includes(category), `Expected related videos for ${category}`);
  }

  assert.match(
    component,
    /categoryVideoIds\[category \?\? ""\]\s*\?\?\s*categoryVideoIds\["patient-education"\]/,
  );
  assert.doesNotMatch(component, /if \(!keys && isExerciseRelevant\)/);
  assert.match(component, /kind\?: "exercise" \| "education"/);
  assert.match(component, /Related videos for this topic/);
  assert.match(article, /getExerciseVideosForArticle\(/);
  assert.match(article, /<ArticleExerciseVideos videos=\{articleExerciseVideos\} \/>/);
});

test("every static article receives its mapped related video panel before the article navigation", async () => {
  const component = await read("src/components/site/ExerciseVideoLibrary.tsx");
  const article = await read("src/routes/blog.$slug.tsx");
  const blogData = await read("src/data/blog.ts");
  const postsSource = blogData.slice(blogData.indexOf("export const blogPosts"));
  const articleSlugs = [...postsSource.matchAll(/^\s+slug: "([^"]+)"/gm)].map(
    (match) => match[1],
  );
  const mappingSource = component.match(
    /const articleVideoIds:[\s\S]*?= \{([\s\S]*?)\n\};/,
  )?.[1] ?? "";
  const mappedSlugs = new Set(
    [...mappingSource.matchAll(/^\s+"([^"]+)":/gm)].map((match) => match[1]),
  );

  assert.ok(articleSlugs.length > 0, "Expected static blog articles to be present");
  for (const slug of articleSlugs) {
    assert.ok(mappedSlugs.has(slug), `Expected a topic-matched video mapping for ${slug}`);
  }

  const panelIndex = article.indexOf("<ArticleExerciseVideos videos={articleExerciseVideos} />");
  const navigationIndex = article.indexOf('aria-label="In this article"');
  assert.ok(panelIndex > -1, "Expected a related video panel in the article template");
  assert.ok(navigationIndex > -1, "Expected article navigation to remain");
  assert.ok(
    panelIndex < navigationIndex,
    "Related videos should appear before long article sections",
  );
  assert.doesNotMatch(
    article,
    /exerciseSectionIndex/,
    "Video placement must not depend on exercise headings",
  );
});
