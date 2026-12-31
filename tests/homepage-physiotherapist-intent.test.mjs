import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("homepage owns the primary physiotherapist in Multan search intent", async () => {
  const route = await read("src/routes/index.tsx");
  const hero = (await read("src/components/site/Hero.tsx")).replace(/\s+/g, " ");

  assert.match(
    route,
    /const TITLE = "Best Physiotherapist in Multan [|] PainFix Physiotherapy Clinic"/,
  );
  assert.ok(hero.includes("home-hero__heading"));
  assert.ok(
    hero.includes('<span className="home-hero__title-line">Best Physiotherapy Options</span>'),
  );
  assert.ok(hero.includes('<span className="home-hero__accent">{" in Multan"}</span>'));
  assert.ok(hero.includes("Book an appointment"));
  assert.ok(hero.includes('href="/book-appointment"'));
  assert.equal((hero.match(/className="home-hero__appointment"/g) ?? []).length, 1);
  assert.doesNotMatch(hero, /Request a clinic appointment|Request a home visit/);
  assert.ok(hero.includes("Shalimar Colony, Multan"));
  assert.ok(hero.includes("home-hero__description"));
  assert.ok(hero.includes("Get directions"));
  assert.ok(hero.includes("homepage_hero_booking"));
});

test("retired broad physiotherapist landing URL returns 404 while booking stays dedicated", async () => {
  const config = JSON.parse(await read("vercel.json"));
  assert.equal(
    config.redirects.some((redirect) => redirect.source === "/physiotherapist-in-multan"),
    false,
  );
  const retiredRoute = await read("src/routes/physiotherapist-in-multan.tsx");
  assert.match(retiredRoute, /notFound\(\)/);
  const bookingRoute = await read("src/routes/book-appointment.tsx");
  assert.ok(bookingRoute.includes('createFileRoute("/book-appointment")'));
});

test("homepage search snippet describes the real clinic location and care scope", async () => {
  const route = await read("src/routes/index.tsx");
  const description = route.match(/const DESCRIPTION =\s*"([^"]+)"/);
  assert.ok(description, "homepage description should be declared once");
  assert.equal(
    description[1],
    "Searching for the best physiotherapy options in Multan? PainFix offers tailored treatment for back pain, sports injuries, and more. Book your appointment today!",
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

  assert.match(
    route,
    /const TITLE = "Best Physiotherapist in Multan [|] PainFix Physiotherapy Clinic"/,
  );
  assert.ok(route.includes('rel: "canonical", href: `${SITE_URL}/`'));
  assert.match(translations, /title: "Home Physiotherapy in Multan"/);
  assert.match(translations, /title: "ملتان میں گھر پر فزیوتھراپی"/);
  assert.ok(homePhysio.includes("{home.serviceNote}"));
  assert.match(faqs, /home physiotherapy visits in Multan/i);
});

test("home-visit metadata retains its primary title while covering the home-visit query variant", async () => {
  const homeVisit = await read("src/routes/home-visit.tsx");
  const translations = await read("src/i18n/translations.ts");
  const ownership = await read("docs/seo/keyword-to-url-ownership-plan-2026-11.md");
  const audit = await read("docs/seo/competitor-home-physiotherapy-multan-2026-12-02.md");

  assert.match(homeVisit, /const TITLE = "Home Physiotherapy in Multan [|] PainFix Clinic"/);
  assert.match(homeVisit, /Home visit physiotherapy in Multan for PKR 2,500/);
  assert.match(homeVisit, /label: "Home Physiotherapy in Multan"/);
  assert.match(translations, /title: "Home Physiotherapy in Multan"/);
  assert.match(translations, /title: "ملتان میں گھر پر فزیوتھراپی"/);
  assert.ok(ownership.includes("Home physiotherapy in Multan (primary head-term ownership)"));
  assert.ok(ownership.includes("retain current title/H1"));
  assert.ok(audit.includes("81 impressions, 0 clicks"));
  assert.ok(audit.includes("Preserve `/home-visit` title/H1 for now"));
});

test("homepage FAQ covers clinic location and local physiotherapy clinic intent", async () => {
  const faqs = await read("src/components/site/home-faqs.ts");
  assert.match(faqs, /Where is PainFix Physiotherapy Clinic located in Multan\?/);
  assert.match(faqs, /Usman Raja Market, near Khair Ul Maarif School, Shalimar Colony, Multan/);
  assert.match(faqs, /Monday to Saturday, 11:00 AM to 4:00 PM/);
});
