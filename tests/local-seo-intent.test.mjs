import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("physiotherapist choice article targets informational intent, not the local booking query", async () => {
  const source = await read("src/data/blog.ts");
  const start = source.indexOf('slug: "best-physiotherapist-in-multan"');
  assert.notEqual(start, -1);
  const end = source.indexOf("\n  },", start);
  const article = source.slice(start, end);

  assert.ok(article.includes('title: "How to Choose the Right Physiotherapist in Multan"'));
  assert.ok(article.includes('seoTitle: "How to Choose a Physiotherapist in Multan | PainFix"'));
  assert.match(article, /updated: "2026-11-11"/);
  assert.match(article, /choose a physiotherapist in Multan/i);
  assert.match(article, /professional credentials/i);
  assert.match(article, /active rehabilitation/i);
  assert.match(article, /reviewed against meaningful outcomes/i);
  assert.match(article, /warning signs/i);
  assert.match(article, /home physiotherapy visits across Multan/i);
  assert.doesNotMatch(article, /selected home-visit options|selected home visits/i);
  assert.doesNotMatch(article, /seoTitle: "Best Physiotherapist in Multan/);
});

test("Kamar Dard exercise guide targets the exercise query with practical safety guidance", async () => {
  const source = await read("src/data/blog.ts");
  const start = source.indexOf('slug: "best-exercises-for-lower-back-pain"');
  assert.notEqual(start, -1);
  const end = source.indexOf("\n  },", start);
  const article = source.slice(start, end);

  assert.ok(article.includes('title: "Kamar Dard Ki 6 Exercises: Reps, Form & Safety"'));
  assert.ok(
    article.includes('seoTitle: "Kamar Dard Ki Exercise: 6 Easy Moves with Reps | PainFix"'),
  );
  assert.match(article, /updated: "2026-12-26"/);
  assert.match(article, /Kamar dard ki exercise/i);
  assert.match(
    article,
    /Kamar dard ki exercise: 6 movements with reps, including pelvic tilts, cat-cow, single knee-to-chest, glute bridges, bird-dog and dead bug/i,
  );
  assert.match(article, /1–2 comfortable movements/);
  assert.match(article, /leg symptoms ka aur neeche spread hona/);
  assert.match(article, /Should I do all six exercises every day/);

  const safetyStart = source.indexOf('slug: "safe-kamar-dard-exercises"');
  assert.notEqual(safetyStart, -1);
  const safetyEnd = source.indexOf("\n  },", safetyStart);
  const safetyArticle = source.slice(safetyStart, safetyEnd);
  assert.ok(
    article.includes(
      'metaDescription:\n      "Kamar dard ki exercise: 6 practical movements for lower back pain, with clear positions, repetitions and safety tips. Learn how to start and progress safely.",',
    ),
  );
  assert.doesNotMatch(safetyArticle, /tags: \[[\s\S]*?kamar dard ki exercise/);
  assert.ok(safetyArticle.includes('title: "Kamar Dard Mein Exercise Kab Rokni Chahiye?"'));
  assert.ok(
    safetyArticle.includes('seoTitle: "Kamar Dard Exercise Safety: Stop Signals | PainFix"'),
  );
  assert.ok(
    safetyArticle.includes(
      'metaDescription:\n      "Kamar dard mein exercise stop signals, warning symptoms and common mistakes. Learn when to modify movement and when to seek medical assessment.",',
    ),
  );
  const articleRoute = await read("src/routes/blog.$slug.tsx");
  assert.match(articleRoute, /post\.slug === "best-exercises-for-lower-back-pain"/);
  assert.match(articleRoute, /params=\{\{ slug: "safe-kamar-dard-exercises" \}\}/);
  assert.match(articleRoute, /post\.slug === "safe-kamar-dard-exercises"/);
  assert.match(articleRoute, /params=\{\{ slug: "best-exercises-for-lower-back-pain" \}\}/);
  assert.match(articleRoute, /six-exercise lower-back guide/);
});

test("priority patient education pages answer clinical intent without overpromising", async () => {
  const blog = await read("src/data/blog.ts");
  const conditions = await read("src/data/conditions.ts");
  const article = (source, slug) => {
    const start = source.indexOf(`slug: "${slug}"`);
    assert.notEqual(start, -1, `missing ${slug}`);
    const end = source.indexOf("\\n  },", start);
    return source.slice(start, end);
  };

  const exercise = article(blog, "best-exercises-for-lower-back-pain");
  assert.match(exercise, /There is no single best exercise/);
  assert.match(exercise, /new numbness or weakness/);
  const triage = article(blog, "kamar-dard-kab-serious-hota-hai");
  assert.match(triage, /Emergency warning signs/);
  assert.match(triage, /saddle-area numbness/);
  assert.match(
    triage,
    /Emergency warning signs should be assessed in an emergency department first/,
  );
  const neckExercises = article(blog, "best-exercises-for-neck-pain");
  assert.match(neckExercises, /hand clumsiness/);
  assert.match(neckExercises, /balance or walking difficulty/);

  for (const slug of ["back-pain", "sciatica", "neck-pain", "knee-pain", "osteoarthritis"]) {
    const condition = article(conditions, slug);
    assert.match(condition, /urgentWarning:/, `${slug} needs explicit urgent-warning guidance`);
    assert.match(
      condition,
      /Recovery (time )?(varies|depends)|Osteoarthritis is a long-term condition/i,
    );
    assert.doesNotMatch(
      condition,
      /guaranteed to cure|will cure|full recovery within a few weeks/i,
    );
  }
  assert.match(article(conditions, "sciatica"), /foot drop/);
  assert.match(article(conditions, "neck-pain"), /gait disturbance/);
  assert.match(article(conditions, "knee-pain"), /hot, red, markedly swollen knee/);
  assert.match(article(conditions, "osteoarthritis"), /does not cure osteoarthritis/i);
});

test("broad Multan landing URLs consolidate to homepage and home-visit", async () => {
  const config = JSON.parse(await read("vercel.json"));
  for (const source of ["/physiotherapy-in-multan", "/physiotherapy-clinic-in-multan"]) {
    assert.ok(
      config.redirects.some(
        (rule) =>
          rule.source === source &&
          rule.destination === "/" &&
          (rule.permanent === true || rule.statusCode === 301),
      ),
    );
  }
  assert.ok(
    config.redirects.some(
      (rule) =>
        rule.source === "/services/home-physiotherapy" &&
        rule.destination === "/home-visit" &&
        (rule.permanent === true || rule.statusCode === 301),
    ),
  );
  const sitemap = await read("src/routes/sitemap[.]xml.ts");
  assert.match(sitemap, /redirectedLandingPaths\.has\(entry\.path\)/);
  for (const path of [
    "/physiotherapy-in-multan",
    "/physiotherapy-clinic-in-multan",
    "/services/home-physiotherapy",
  ]) {
    assert.ok(sitemap.includes(path));
  }
});

test("sitemap remains available when optional dynamic listings fail", async () => {
  const sitemap = await read("src/routes/sitemap[.]xml.ts");
  assert.match(sitemap, /clinicianSlugs = \[\]/);
  assert.match(sitemap, /internshipEntries = \[\]/);
  assert.doesNotMatch(sitemap, /status: 503/);
});

test("service and condition hubs route broad local discovery links to the homepage", async () => {
  const services = await read("src/routes/services.index.tsx");
  const conditions = await read("src/routes/conditions.index.tsx");
  assert.ok(services.includes('to="/"'));
  assert.ok(conditions.includes('to="/"'));
  assert.ok(!services.includes('to="/physiotherapy-in-multan"'));
  assert.ok(!conditions.includes('to="/physiotherapy-in-multan"'));
});

test("homepage owns broad local discovery while booking remains separate", async () => {
  const homepage = await read("src/routes/index.tsx");
  const config = JSON.parse(await read("vercel.json"));
  assert.ok(
    homepage.includes(
      'const TITLE = "Best Physiotherapist in Multan | PainFix Physiotherapy Clinic"',
    ),
  );
  assert.ok(!config.redirects.some((rule) => rule.source === "/physiotherapist-in-multan"));
  const booking = await read("src/routes/book-appointment.tsx");
  assert.ok(booking.length > 0);
});

test("slipped-disc search intent maps to the existing slipped-disc condition route", async () => {
  const conditions = await read("src/data/conditions.ts");
  const ownershipPlan = await read("docs/seo/keyword-to-url-ownership-plan-2026-11.md");

  assert.match(conditions, /slug: "slipped-disc"/);
  assert.ok(
    ownershipPlan.includes(
      String.fromCharCode(96) + "/conditions/slipped-disc" + String.fromCharCode(96),
    ),
  );
  assert.doesNotMatch(ownershipPlan, /do not create a separate slipped-disc URL/i);
});

test("remaining city-intent route fallbacks retain permanent redirects", async () => {
  for (const [path, route] of [
    ["src/routes/physiotherapy-in-multan.tsx", "/physiotherapy-in-multan"],
    ["src/routes/physiotherapy-clinic-in-multan.tsx", "/physiotherapy-clinic-in-multan"],
  ]) {
    const source = await read(path);
    assert.ok(source.includes(`createFileRoute("${route}")`));
    assert.ok(source.includes('redirect({ to: "/", statusCode: 301 })'));
  }
});

test("retired broad physiotherapist URLs return not found without redirect rules", async () => {
  const config = JSON.parse(await read("vercel.json"));
  for (const [path, route] of [
    ["/physiotherapist-in-multan", "src/routes/physiotherapist-in-multan.tsx"],
    ["/best-physiotherapist-in-multan", "src/routes/best-physiotherapist-in-multan.tsx"],
  ]) {
    assert.equal(
      config.redirects.some((rule) => rule.source === path),
      false,
    );
    assert.match(await read(route), /notFound\(\)/);
  }
});

test("clinic-location city URL redirects to the canonical homepage", async () => {
  const route = await read("src/routes/physiotherapy-clinic-in-multan.tsx");
  const homepage = await read("src/routes/index.tsx");
  assert.ok(route.includes('throw redirect({ to: "/", statusCode: 301 });'));
  assert.match(homepage, /Physiotherapist in Multan/);
});

test("local Multan landing pages describe home visits as available citywide", async () => {
  const localPages = await read("src/data/localPages.ts");
  const homeVisit = await read("src/routes/home-visit.tsx");

  assert.ok(localPages.includes("export const localPages: LocalPage[] = [];"));
  assert.doesNotMatch(
    localPages,
    /Selected home visits|Selected home physiotherapy visits|selected home visits/i,
  );
  assert.match(homeVisit, /PainFix arranges home physiotherapy visits across Multan/);
  assert.match(homeVisit, /ملتان میں گھر پر فزیوتھراپی وزٹس فراہم کرتا ہے/);
});

test("lower-back exercise article provides a scannable, non-prescriptive dosage reference", async () => {
  const route = await read("src/routes/blog.$slug.tsx");
  assert.match(route, /Quick reference: repetitions and starting dose/);
  assert.match(route, /one set of one or two comfortable exercises/);
  for (const exercise of [
    "Pelvic tilts",
    "Cat–cow",
    "Single knee-to-chest",
    "Glute bridge",
    "Bird-dog",
    "Dead bug",
  ]) {
    assert.ok(route.includes(exercise), `missing dosage reference for ${exercise}`);
  }
  assert.match(route, /Movement focus/);
  assert.match(route, /Stop and seek clinical/);
  assert.match(route, /usual level within 24 hours/);
});

test("lower-back exercise article includes accessible, attributed exercise images", async () => {
  const gallery = await read("src/components/site/LowerBackExerciseGallery.tsx");
  const articleRoute = await read("src/routes/blog.$slug.tsx");
  assert.match(articleRoute, /LowerBackExerciseGallery/);
  assert.match(gallery, /loading="lazy"/);
  assert.match(gallery, /alt: "CDC animation showing a pelvic tilt/);
  assert.match(gallery, /CC BY-SA 4\.0/);
  assert.match(gallery, /Bird-dog/);
});

test("blog authorship is distinct from explicitly documented medical review", async () => {
  const route = await read("src/routes/blog.$slug.tsx");
  const authorCard = await read("src/components/site/AuthorCard.tsx");
  const dbBlog = await read("src/lib/dbBlog.ts");

  assert.match(route, /const reviewerKey = post\.medicalReviewerKey/);
  assert.match(route, /reviewerKey !== post\.authorKey/);
  assert.match(route, /authorName=\{post\.authorName\}/);
  assert.match(authorCard, /Written by/);
  assert.match(authorCard, /Medically reviewed by/);
  assert.match(authorCard, /Last updated:/);
  assert.doesNotMatch(authorCard, /Last reviewed and updated/);
  assert.match(dbBlog, /authorKey: ""/);
  assert.match(dbBlog, /medicalReviewerKey: row\.medical_reviewer_key/);
});

test("Dr Zain profile links to existing service and condition routes without changing profile claims", async () => {
  const profile = await read("src/components/site/DoctorProfile.tsx");
  assert.match(profile, /Physiotherapy Services & Conditions/);
  for (const slug of [
    "manual-therapy",
    "exercise-therapy",
    "sports-rehabilitation",
    "home-physiotherapy",
  ]) {
    assert.ok(profile.includes(`["${slug}"`));
  }
  for (const slug of ["back-pain", "neck-pain", "sciatica", "slipped-disc", "frozen-shoulder"]) {
    assert.ok(profile.includes(`["${slug}"`));
  }
  assert.match(profile, /Clinic Information/);
});
test("homepage local-commercial metadata is clear while existing ownership and conversion paths stay intact", async () => {
  const homepage = await read("src/routes/index.tsx");
  const hero = await read("src/components/site/Hero.tsx");
  const bookingForm = await read("src/components/site/CityBookingForm.tsx");
  assert.ok(
    homepage.includes(
      'const TITLE = "Best Physiotherapist in Multan | PainFix Physiotherapy Clinic"',
    ),
  );
  assert.ok(
    homepage.includes(
      "Searching for the best physiotherapy options in Multan? PainFix offers tailored treatment for back pain, sports injuries, and more. Book your appointment today!",
    ),
  );
  assert.match(
    hero,
    /home-hero__title-line">Best Physiotherapy Options[\s\S]*home-hero__accent">{" in Multan"}/,
  );
  assert.match(hero, /Shalimar Colony, Multan/);
  assert.match(hero, /Book an appointment/);
  assert.match(hero, /href="\/book-appointment"/);
  assert.doesNotMatch(hero, /Request a clinic appointment|Request a home visit/);
  assert.match(homepage, /rel: "canonical"/);
  const config = JSON.parse(await read("vercel.json"));
  for (const source of ["/physiotherapy-in-multan", "/physiotherapy-clinic-in-multan"]) {
    assert.ok(
      config.redirects.some(
        (rule) =>
          rule.source === source &&
          rule.destination === "/" &&
          (rule.permanent === true || rule.statusCode === 301),
      ),
    );
  }
  assert.match(
    bookingForm,
    /window\.location\.assign\(\s*bookingWhatsAppUrl\("multan", values, whatsappUrl \?\? WHATSAPP_URL, service\),\s*\)/,
  );
  assert.match(bookingForm, /Send booking request on WhatsApp/);
  assert.doesNotMatch(bookingForm, /CalendlyInline|Details ready below/);
});

test("kamar dard symptoms article aligns its search snippet with the existing symptoms query", async () => {
  const source = await read("src/data/blog.ts");
  const start = source.indexOf('slug: "kamar-dard-kab-serious-hota-hai"');
  assert.notEqual(start, -1);
  const end = source.indexOf("\n  },", start);
  const article = source.slice(start, end);
  assert.match(article, /seoTitle: "Kamar Dard Symptoms: Wajah, Causes & Red Flags \\| PainFix"/);
  assert.match(article, /metaDescription:[\s\S]*Kamar dard ki wajah, symptoms aur red flags/);
  assert.match(article, /updated: "2026-12-26"/);
  assert.match(article, /medicalReviewerKey: "JD"/);
});

test("clinical internship metadata uses a concise, accurate search snippet", async () => {
  const route = await read("src/routes/internships.$slug.tsx");
  assert.match(route, /program\?\.slug === "clinical-physiotherapy-internship"/);
  assert.match(route, /Clinical Physiotherapy Internship \| PainFix/);
  assert.match(route, /Supervised 40-working-day clinical physiotherapy internship in Multan/);
  assert.match(route, /path: \`\/internships\/\${params.slug}\`/);
});

test("high-visibility lower-back guides provide clinically gated links to the back-pain pathway", async () => {
  const route = await read("src/routes/blog.$slug.tsx");
  const booking = await read("src/routes/book-appointment.tsx");
  const condition = await read("src/data/conditions.ts");

  const exerciseHeading = route.indexOf("When exercises are not enough");
  assert.notEqual(exerciseHeading, -1);
  const exerciseStart = route.lastIndexOf(
    'post.slug === "best-exercises-for-lower-back-pain"',
    exerciseHeading,
  );
  const exerciseSection = route.slice(
    exerciseStart,
    route.indexOf("{/* Conversion CTA */}", exerciseHeading),
  );
  assert.match(exerciseSection, /symptoms persist, recur, or limit work or\s+daily activities/i);
  assert.match(exerciseSection, /to="\/book-appointment"/);
  assert.match(exerciseSection, /book a physiotherapy assessment at PainFix in Multan/i);
  assert.match(exerciseSection, /Request a clinic assessment in Multan/);
  assert.match(exerciseSection, /inline-flex min-h-11 items-center justify-center/);
  assert.match(booking, /createFileRoute\("\/book-appointment"\)/);

  const triageStart = route.indexOf('post.slug === "kamar-dard-kab-serious-hota-hai"');
  assert.notEqual(triageStart, -1);
  const triageEnd = route.indexOf("{/* Conversion CTA */}", triageStart);
  const triageSection = route.slice(triageStart, triageEnd);
  assert.match(triageSection, /seek emergency medical assessment first/i);
  assert.match(triageSection, /If none of these\s+warning signs are present/i);
  assert.match(triageSection, /to="\/book-appointment"/);
  assert.match(triageSection, /params=\{\{ slug: "back-pain" \}\}/);
  assert.match(condition, /slug: "back-pain"/);
});

test("home-visit page strengthens booking intent without competing with homepage ownership", async () => {
  const route = await read("src/routes/home-visit.tsx");
  const translations = await read("src/i18n/translations.ts");
  const homepage = await read("src/routes/index.tsx");
  const homePhysio = await read("src/components/site/HomePhysio.tsx");

  assert.match(route, /const TITLE = "Home Physiotherapy in Multan \| PainFix Clinic"/);
  assert.match(route, /const DESCRIPTION =/);
  assert.match(route, /canonical\("\/home-visit"\)/);
  assert.match(route, /breadcrumbLd\(/);
  assert.match(route, /to="\/conditions\/\$slug"/);
  for (const slug of ["back-pain", "sciatica", "knee-pain", "slipped-disc"]) {
    assert.ok(route.includes(`slug: "${slug}"`), `missing contextual link for ${slug}`);
  }
  assert.match(
    route,
    /confirm travel coverage and physiotherapist availability before scheduling/i,
  );
  assert.match(route, /PKR 2,500/);
  assert.match(route, /one treatment session and travel/i);
  assert.match(translations, /A home visit shaped around your needs/);
  assert.match(translations, /Who may benefit from a home visit/);
  assert.match(translations, /How much does a home physiotherapy visit cost in Multan/);
  assert.match(translations, /Which areas in Multan can request a home visit/);
  assert.match(translations, /گھر پر وزٹ کن افراد کے لیے مفید ہو سکتا ہے/);
  assert.match(homepage, /<HomePhysio \/>/);
  assert.match(homePhysio, /home\.title/);
  assert.match(translations, /title: "Home Physiotherapy in Multan"/);
});

test("high-visibility back-pain articles show contextual WhatsApp CTAs without bypassing emergency triage", async () => {
  const route = await read("src/routes/blog.$slug.tsx");
  assert.match(route, /data-cta="article-whatsapp"/);
  assert.match(route, /data-cta-location="quick-answer"/);
  assert.match(route, /data-cta-location="article-bottom"/);
  assert.match(route, /href=\{articleWhatsAppUrl\}/);
  assert.match(route, /Assalamu alaikum PainFix/);
  assert.match(route, /Main ne aapki kamar dard ki exercise guide dekhi hai/);
  assert.match(route, /Not sure which exercise is suitable for you\?/);
  assert.match(route, /Symptoms keep returning or affecting daily activities\?/);
  assert.match(route, /WHATSAPP_CONSULT_URL/);
  assert.match(route, /Emergency warning signs need emergency medical assessment first/);
  assert.match(
    route,
    /New or progressive weakness, saddle numbness, or bladder\/bowel changes need urgent medical care/,
  );
});
test("local discovery internal links point to the homepage from supporting pages", async () => {
  const blog = await read("src/routes/blog.$slug.tsx");
  const service = await read("src/routes/services.$slug.tsx");
  assert.match(blog, /post\.slug === "best-physiotherapist-in-multan"/);
  assert.match(blog, /<Link to="\/"[^>]*>[\s\S]*physiotherapist in Multan/);
  assert.match(service, /service\.slug === "exercise-therapy"/);
  assert.match(service, /<Link to="\/"[^>]*>[\s\S]*physiotherapist in Multan/);
});

test("fitness resources hub links to its priority programme pages", async () => {
  const source = await read("src/routes/fitness-resources.tsx");
  for (const slug of [
    "30-day-mobility",
    "4-week-weight-management",
    "cool-down-guide",
    "back-pain-recovery",
  ]) {
    assert.ok(source.includes(`params={{ slug: "${slug}" }}`), `missing link to ${slug}`);
  }
});

test("Dr Zain profile snippet prioritises his entity and clinic identity", async () => {
  const source = await read("src/lib/doctor-seo.ts");
  assert.ok(source.includes('"Dr Zain Ul Abideen PT, Physiotherapist in Multan | PainFix"'));
  assert.ok(
    source.includes(
      '"Dr Zain Ul Abideen PT is Founder & Head Physiotherapist at PainFix in Multan. View his DPT profile, clinical focus, rehabilitation approach and patient education guides."',
    ),
  );
});

test("back-pain article cluster links exercise and symptom queries to their intended guides", async () => {
  const route = await read("src/routes/blog.$slug.tsx");
  assert.match(
    route,
    /targetSlug: "best-exercises-for-lower-back-pain",\s*anchorText: "kamar exercise"/,
  );
  assert.match(
    route,
    /targetSlug: "best-exercises-for-lower-back-pain",\s*anchorText: "kamar dard ki exercise"/,
  );
  assert.match(
    route,
    /targetSlug: "kamar-dard-kab-serious-hota-hai", anchorText: "kamar dard symptoms"/,
  );
  assert.match(route, /to="\/blog\/\$slug"/);
});
