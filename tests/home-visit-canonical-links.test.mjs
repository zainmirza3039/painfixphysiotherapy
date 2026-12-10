import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("home physiotherapy navigation points directly to the canonical home-visit page", async () => {
  const [constants, relatedServices, servicesIndex, redirects] = await Promise.all([
    read("src/components/site/constants.ts"),
    read("src/components/site/RelatedServices.tsx"),
    read("src/routes/services.index.tsx"),
    read("vercel.json"),
  ]);

  assert.match(constants, /label: "Home Physiotherapy",\s*to: "\/home-visit"/);
  assert.doesNotMatch(
    constants,
    /label: "Home Physiotherapy",[\s\S]{0,140}slug: "home-physiotherapy"/,
  );
  assert.match(relatedServices, /service\.slug === "home-physiotherapy"[\s\S]*?to="\/home-visit"/);
  assert.match(servicesIndex, /service\.slug === "home-physiotherapy"[\s\S]*?to="\/home-visit"/);

  // Keep the permanent redirect for old external links and bookmarks.
  const redirectConfig = JSON.parse(redirects);
  assert.ok(
    redirectConfig.redirects.some(
      (redirect) =>
        redirect.source === "/services/home-physiotherapy" &&
        redirect.destination === "/home-visit" &&
        redirect.permanent === true,
    ),
  );
});
