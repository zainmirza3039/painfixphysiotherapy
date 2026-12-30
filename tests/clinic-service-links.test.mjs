import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("all 15 Google Business Profile services link to relevant existing PainFix pages", async () => {
  const [serviceLinks, servicesIndex, services, conditions, redirects] = await Promise.all([
    read("src/data/clinicServiceLinks.ts"),
    read("src/routes/services.index.tsx"),
    read("src/data/services.ts"),
    read("src/data/conditions.ts"),
    read("vercel.json"),
  ]);

  const labels = [
    "Home Physiotherapy",
    "Physical Therapy",
    "Manual Therapy",
    "Dry Needling",
    "Electrotherapy",
    "Acupuncture",
    "Hijama",
    "Back Pain Treatment",
    "Sciatica Nerve Pain Treatment",
    "Cervical Radiculopathy Treatment",
    "Knee Osteoarthritis Physiotherapy",
    "Sports Injury Rehabilitation",
    "Stroke Patient Recovery",
    "Post Surgical Rehabilitation",
    "Vertigo Management",
  ];

  for (const label of labels) {
    assert.ok(
      serviceLinks.includes(`label: "${label}"`),
      `Missing GBP service: ${label}`,
    );
  }
  assert.equal((serviceLinks.match(/label: "/g) ?? []).length, 15);

  const serviceSlugs = [...services.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
  const conditionSlugs = [...conditions.matchAll(/slug:\s*"([^"]+)"/g)].map((match) => match[1]);
  const mappedServiceSlugs = [
    ...serviceLinks.matchAll(/kind: "service",[\s\S]*?slug: "([^"]+)"/g),
  ].map((match) => match[1]);
  const mappedConditionSlugs = [
    ...serviceLinks.matchAll(/kind: "condition",[\s\S]*?slug: "([^"]+)"/g),
  ].map((match) => match[1]);

  for (const slug of mappedServiceSlugs) {
    assert.ok(serviceSlugs.includes(slug), `Unknown service page: ${slug}`);
  }
  for (const slug of mappedConditionSlugs) {
    assert.ok(conditionSlugs.includes(slug), `Unknown condition page: ${slug}`);
  }

  assert.match(servicesIndex, /clinicServiceLinks\.map\(\(item\) =>/);
  assert.match(servicesIndex, /to="\/services\/\$slug"/);
  assert.match(servicesIndex, /to="\/conditions\/\$slug"/);
  assert.match(servicesIndex, /to=\{item\.to\}/);

  const redirectConfig = JSON.parse(redirects);
  assert.ok(
    redirectConfig.redirects.some(
      (redirect) =>
        redirect.source === "/services/home-physiotherapy" &&
        redirect.destination === "/home-visit" &&
        redirect.permanent === true,
    ),
    "Keep the established home-physiotherapy redirect to the canonical home-visit page",
  );
});

// This test guards the GBP-to-page mapping against future route drift.
