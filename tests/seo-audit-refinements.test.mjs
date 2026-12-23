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

test("booking page explains the assessment and appointment request process", async () => {
  const source = await readFile(new URL("src/routes/book-appointment.tsx", repo), "utf8");
  assert.match(source, /What to expect from your PainFix appointment/);
  assert.match(source, /sending a request/);
  assert.match(source, /Before your assessment/);
  assert.match(source, /Usman Raja Market/);
});

test("certificate verification remains noindex but includes breadcrumb structured data", async () => {
  const source = await readFile(new URL("src/routes/verify-certificate.tsx", repo), "utf8");
  assert.match(source, /X-Robots-Tag.*noindex/);
  assert.match(source, /name: "robots", content: "noindex, nofollow, noarchive"/);
  assert.match(source, /breadcrumbLd\(/);
});

test("blog index links to the fitness resources hub and priority programmes", async () => {
  const source = await readFile(new URL("src/routes/blog.index.tsx", repo), "utf8");
  for (const slug of [
    "/fitness-resources",
    "30-day-mobility",
    "4-week-weight-management",
    "cool-down-guide",
    "back-pain-recovery",
  ]) {
    assert.ok(source.includes(slug), `Missing contextual link to ${slug}`);
  }
});

test("Dr Zain profile meta description stays within the 160-character limit", async () => {
  const source = await readFile(new URL("src/lib/doctor-seo.ts", repo), "utf8");
  const description =
    "Dr Zain Ul Abideen PT is a physiotherapist in Multan and Founder & Head Physiotherapist at PainFix. Explore his clinical focus and request an appointment.";
  assert.ok(description.length <= 160);
  assert.ok(source.includes(description));
});
