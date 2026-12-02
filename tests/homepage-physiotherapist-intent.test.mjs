import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("homepage owns the primary physiotherapist in Multan search intent", async () => {
  const route = await read("src/routes/index.tsx");
  const hero = (await read("src/components/site/Hero.tsx")).replace(/\s+/g, " ");

  assert.match(route, /const TITLE = "Best Physiotherapist in Multan [|] PainFix Clinic"/);
  assert.ok(hero.includes("home-hero__heading home-hero__heading--top"));
  assert.ok(hero.includes('Physiotherapist in <span className="home-hero__accent">Multan.'));
  assert.ok(hero.includes("Book a clinic appointment"));
  assert.ok(hero.includes("Book a home visit"));
  assert.ok(hero.includes("Shalimar Colony, Multan"));
  assert.ok(!hero.includes("home-hero__description"));
});

test("broad physiotherapist landing URL redirects home while booking stays on its dedicated route", async () => {
  const config = JSON.parse(await read("vercel.json"));
  assert.ok(
    config.redirects.some(
      (redirect) =>
        redirect.source === "/physiotherapist-in-multan" &&
        redirect.destination === "/" &&
        (redirect.permanent === true || redirect.statusCode === 301),
    ),
  );
  const bookingRoute = await read("src/routes/book-appointment.tsx");
  assert.ok(bookingRoute.includes('createFileRoute("/book-appointment")'));
});

test("homepage search snippet describes the real clinic location and care scope", async () => {
  const route = await read("src/routes/index.tsx");
  const description = route.match(/const DESCRIPTION =\s*"([^"]+)"/);
  assert.ok(description, "homepage description should be declared once");
  assert.equal(
    description[1],
    "PainFix Physiotherapy Clinic in Shalimar Colony, Multan offers DPT-led care for back, neck, joint and movement problems, plus home physiotherapy visits.",
  );
  assert.ok(description[1].length <= 160, "homepage description should remain concise");
  assert.match(route, /\{ property: "og:description", content: DESCRIPTION \}/);
  assert.match(route, /\{ name: "twitter:description", content: DESCRIPTION \}/);
  assert.match(route, /rel: "canonical"/);
});

test("homepage gives home physiotherapy in Multan clear secondary service intent", async () => {
  const route = await read("src/routes/index.tsx");
  const homePhysio = await read("src/components/site/HomePhysio.tsx");
  const translations = await read("src/i18n/translations.ts");
  const faqs = await read("src/components/site/home-faqs.ts");

  assert.match(route, /const TITLE = "Best Physiotherapist in Multan [|] PainFix Clinic"/);
  assert.ok(route.includes('rel: "canonical", href: `${SITE_URL}/`'));
  assert.match(translations, /title: "Home Physiotherapy in Multan"/);
  assert.match(translations, /title: "ملتان میں گھر پر فزیوتھراپی"/);
  assert.ok(homePhysio.includes("{home.serviceNote}"));
  assert.match(faqs, /home physiotherapy visits in Multan/i);
});

test("home-visit metadata remains stable pending query-level evidence", async () => {
  const homeVisit = await read("src/routes/home-visit.tsx");
  const translations = await read("src/i18n/translations.ts");
  const ownership = await read("docs/seo/keyword-to-url-ownership-plan-2026-11.md");
  const audit = await read("docs/seo/competitor-home-physiotherapy-multan-2026-12-02.md");

  assert.match(homeVisit, /const TITLE = "Home Physiotherapy in Multan [|] PainFix Clinic"/);
  assert.match(homeVisit, /Home physiotherapy in Multan for PKR 2,500/);
  assert.match(homeVisit, /label: "Home Physiotherapy in Multan"/);
  assert.match(translations, /title: "Home Physiotherapy in Multan"/);
  assert.match(translations, /title: "ملتان میں گھر پر فزیوتھراپی"/);
  assert.ok(ownership.includes("Home physiotherapy in Multan (primary head-term ownership)"));
  assert.ok(ownership.includes("retain current title/H1"));
  assert.ok(audit.includes("81 impressions, 0 clicks"));
  assert.ok(audit.includes("Preserve `/home-visit` title/H1 for now"));
});
