import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);

test("default public page hero images render outside the reveal animation wrapper", async () => {
  const source = await readFile(new URL("src/components/site/PageHero.tsx", repo), "utf8");
  const imageStart = source.indexOf('{variant !== "article" && image && (');
  const revealStart = source.indexOf('<Reveal anim="up">');
  assert.ok(imageStart >= 0, "default hero image is rendered");
  assert.ok(revealStart >= 0, "text reveal wrapper remains");
  assert.ok(imageStart < revealStart, "hero image is not hidden by reveal opacity");
  assert.match(source, /aspect-\[16\/9\]/);
  assert.match(source, /imageFit === "contain" \? "object-contain" : "object-cover"/);
  assert.match(source, /width=\{1440\}/);
  assert.match(source, /height=\{810\}/);
});

test("public hero and internship imagery use frameless editorial crops", async () => {
  const styles = await readFile(new URL("src/styles.css", repo), "utf8");
  const card = await readFile(
    new URL("src/components/internships/InternshipCard.tsx", repo),
    "utf8",
  );
  assert.match(styles, /\.public-page-hero__image \{[\s\S]*?border: 0;[\s\S]*?border-radius: 0;/);
  assert.match(
    styles,
    /\.internship-program-card__media img \{[\s\S]*?object-position: center 38%;/,
  );
  assert.match(card, /internship-program-card__media aspect-\[16\/9\]/);
  assert.match(
    card,
    /Illustrative photograph of a physiotherapist guiding a patient through therapeutic exercise/,
  );
  assert.doesNotMatch(card, /rounded-\[1\.5rem\]|shadow-soft/);
});

test("internship imagery remains lazy-loaded and the published program link remains unchanged", async () => {
  const card = await readFile(
    new URL("src/components/internships/InternshipCard.tsx", repo),
    "utf8",
  );
  assert.match(card, /loading="lazy"/);
  assert.match(card, /to="\/internships\/\$slug"/);
  assert.match(card, /params=\{\{ slug: program\.slug \}\}/);
});
