import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("root metadata provides a complete branded social-image fallback", async () => {
  const root = await read("src/routes/__root.tsx");
  for (const tag of [
    'property: "og:image"',
    'property: "og:image:secure_url"',
    'property: "og:image:alt"',
    'name: "twitter:image"',
    'name: "twitter:image:alt"',
    'name: "twitter:card", content: "summary_large_image"',
  ]) {
    assert.ok(root.includes(tag), "Root route is missing " + tag);
  }
  assert.ok(root.includes("`${SITE_URL}/painfix-logo.png`"));
});

test("shared page metadata always emits absolute, synchronized OG and X images", async () => {
  const seo = await read("src/lib/seo.ts");
  assert.ok(seo.includes("const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/painfix-logo.png`"));
  assert.match(seo, /function absoluteSocialImageUrl\(image\?: string\): string/);
  for (const tag of [
    '"og:image"',
    '"og:image:secure_url"',
    '"og:image:alt"',
    '"twitter:image"',
    '"twitter:image:alt"',
    '"twitter:card"',
  ]) {
    assert.ok(seo.includes(tag), "Shared page metadata is missing " + tag);
  }
  assert.match(seo, /const socialImage = absoluteSocialImageUrl\(image\)/);
});

test("blog articles use their category or uploaded featured image for social cards", async () => {
  const blog = await read("src/routes/blog.$slug.tsx");
  assert.ok(blog.includes("getBlogVisual(post.category, post.heroImage, post.slug)"));
  assert.match(blog, /image: socialVisual\.src/);
  assert.match(blog, /imageAlt: socialVisual\.alt/);
});

test("condition pages use condition-specific social images", async () => {
  const conditions = await read("src/routes/conditions.$slug.tsx");
  assert.match(
    conditions,
    /import\s*{\s*conditionImages,\s*conditionImageAlt,\s*conditionImageAltFallback,?\s*}\s*from\s*["']@\/data\/conditionImages["']/,
  );
  assert.match(conditions, /image: socialImage/);
  assert.match(conditions, /imageAlt: conditionImageAlt\[loaderData\.slug\]/);
});

test("service pages use service-specific social images", async () => {
  const services = await read("src/routes/services.$slug.tsx");
  assert.match(services, /image: serviceImages\[service\.slug\]/);
  assert.match(services, /imageAlt: serviceImageAlt\[service\.slug\]/);
});

test("homepage and clinician profile metadata retain their explicit images", async () => {
  const home = await read("src/routes/index.tsx");
  const clinician = await read("src/lib/doctor-seo.ts");
  assert.ok(home.includes('{ property: "og:image", content: `${SITE_URL}/painfix-logo.png` }'));
  assert.ok(home.includes('{ name: "twitter:image", content: `${SITE_URL}/painfix-logo.png` }'));
  assert.ok(clinician.includes("image,"));
  assert.ok(clinician.includes("meta: pageMeta({"));
});
