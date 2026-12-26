import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);

test("homepage features only the BMI calculator and links to the complete tools hub", async () => {
  const source = await readFile(new URL("src/components/site/HomeBmi.tsx", repo), "utf8");
  assert.match(source, /<BmiCalculator \/>/);
  assert.match(source, /to="\/health-calculators"/);
  assert.match(source, /View all health tools/);
  assert.doesNotMatch(source, /const TOOLS = \[/);
  assert.doesNotMatch(source, /Calorie Calculator|Water Intake|Protein Intake|Ideal Weight/);
});

test("header logo is rounded and the public header uses softer surfaces", async () => {
  const navbar = await readFile(new URL("src/components/site/Navbar.tsx", repo), "utf8");
  assert.match(navbar, /rounded-full border border-border\/50 bg-white shadow-sm/);
  assert.match(navbar, /bg-surface\/45/);
  assert.match(navbar, /shadow-\[0_2px_12px_rgba\(22,50,74,0\.05\)\]/);
});

test("footer social links use recognisable platform brand marks", async () => {
  const footer = await readFile(new URL("src/components/site/Footer.tsx", repo), "utf8");
  for (const brand of ["Facebook", "Instagram", "TikTok", "LinkedIn", "YouTube"]) {
    assert.ok(footer.includes(`label: "${brand}"`), `${brand} link is present`);
  }
  assert.match(footer, /function SocialBrandIcon/);
  assert.match(footer, /<SocialBrandIcon label={s.label} \/>/);
});

test("homepage hero uses a responsive full-bleed signboard background with readable overlay", async () => {
  const [hero, route, styles] = await Promise.all([
    readFile(new URL("src/components/site/Hero.tsx", repo), "utf8"),
    readFile(new URL("src/routes/index.tsx", repo), "utf8"),
    readFile(new URL("src/styles.css", repo), "utf8"),
  ]);
  assert.ok(hero.includes("painfix-sign-960.webp"));
  assert.ok(hero.includes("painfix-sign-1800.webp"));
  assert.ok(hero.includes('fetchPriority="high"'));
  assert.ok(hero.includes('className="home-hero__heading"'));
  assert.ok(hero.includes("home-hero__title-line"));
  assert.ok(route.includes('type: "image/webp"'));
  assert.ok(route.includes("painfixSign960"));
  assert.ok(styles.includes(".home-hero::before {"));
  assert.ok(styles.includes("linear-gradient("));
  assert.ok(styles.includes(".home-hero__background {"));
  assert.ok(styles.includes("object-fit: cover;"));
  const headingStart = styles.indexOf(".home-hero__heading {");
  const accentStart = styles.lastIndexOf(".home-hero__accent {");
  assert.ok(
    styles.slice(headingStart, styles.indexOf("}", headingStart)).includes("font-weight: 700;"),
  );
  assert.ok(
    styles
      .slice(accentStart, styles.indexOf("}", accentStart))
      .includes("color: var(--inverse-accent);"),
  );
  assert.ok(styles.includes("object-position: 58% 45%;"));
  assert.ok(styles.includes("@media (max-width: 767px)"));
  assert.ok(styles.includes("@media (prefers-reduced-motion: reduce)"));
  assert.ok(styles.includes(".home-hero__copy,"));
  assert.ok(styles.includes("transition: none;"));
});

test("treatment catalogue component retains treatment-specific imagery for its dedicated routes", async () => {
  const source = await readFile(new URL("src/components/site/Services.tsx", repo), "utf8");
  for (const photoId of ["20860597", "20860594", "30483049", "20860580"]) {
    assert.ok(source.includes(`/photos/${photoId}/`), `treatment photo ${photoId} is mapped`);
  }
  assert.match(source, /illustrative photograph/i);
  assert.match(source, /loading="lazy"/);
  assert.match(source, /fetchPriority="low"/);
  assert.match(source, /sizes="\(min-width: 1280px\) 33vw/);
});
test("homepage treatment and condition cards retain the editorial static-grid visual system", async () => {
  const [route, conditions, styles] = await Promise.all([
    readFile(new URL("src/routes/index.tsx", repo), "utf8"),
    readFile(new URL("src/components/site/Conditions.tsx", repo), "utf8"),
    readFile(new URL("src/styles.css", repo), "utf8"),
  ]);
  assert.match(route, /import \{ Services \}/);
  assert.match(route, /<Hero \/>[\s\S]*<Services \/>[\s\S]*<Conditions \/>/);
  assert.match(conditions, /home-discovery-section/);
  assert.match(conditions, /home-discovery__card/);
  assert.match(conditions, /home-discovery__media/);
  assert.match(conditions, /home-discovery__title/);
  assert.match(conditions, /home-discovery__description/);
  assert.match(conditions, /grid-cols-2[\s\S]*lg:grid-cols-3/);
  assert.doesNotMatch(conditions, /HomeCardCarousel|painfix-card-slider/);
  assert.match(styles, /\.painfix-home \.home-discovery__card/);
  assert.match(styles, /border-radius: 0\.35rem/);
  assert.match(styles, /@media \(max-width: 767px\)/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
});

test("homepage clinician, Google review and care-process sections use the Phase 5 trust system", async () => {
  const [clinicians, reviews, process, styles] = await Promise.all([
    readFile(new URL("src/components/site/MeetDoctors.tsx", repo), "utf8"),
    readFile(new URL("src/components/site/GoogleReviews.tsx", repo), "utf8"),
    readFile(new URL("src/components/site/WhyChooseUs.tsx", repo), "utf8"),
    readFile(new URL("src/styles.css", repo), "utf8"),
  ]);
  assert.match(clinicians, /home-trust-section--clinicians/);
  assert.match(clinicians, /home-team-card--editorial/);
  assert.match(clinicians, /usePublishedClinicians/);
  assert.match(clinicians, /clinicianWhatsAppUrl/);
  assert.match(reviews, /home-trust-section--reviews/);
  assert.match(reviews, /home-review-panel/);
  assert.match(reviews, /GOOGLE_BUSINESS_PROFILE_URL/);
  assert.match(reviews, /grwidget-embed/);
  assert.match(process, /home-trust-section--process/);
  assert.match(process, /Assessment first\. A plan built around you\./);
  assert.match(styles, /\.home-team-card--editorial/);
  assert.match(styles, /grid-template-columns: minmax\(7rem, 0\.34fr\) minmax\(0, 0\.66fr\)/);
  assert.match(styles, /\.home-review-panel/);
  assert.match(styles, /\.home-trust-section--process \.home-principle/);
  assert.match(
    styles,
    /\.home-trust-section--process \.home-principle h3 \{\s*color: var\(--foreground\)/,
  );
  assert.match(
    styles,
    /\.home-trust-section--process \.home-principle p \{\s*color: var\(--muted-foreground\)/,
  );
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
});

test("homepage fees, FAQ and final clinic CTA use the Phase 6 conversion system without changing destinations or facts", async () => {
  const [fees, faq, faqData, cta, styles, facts] = await Promise.all([
    readFile(new URL("src/components/site/ConsultationFees.tsx", repo), "utf8"),
    readFile(new URL("src/components/site/FAQ.tsx", repo), "utf8"),
    readFile(new URL("src/components/site/home-faqs.ts", repo), "utf8"),
    readFile(new URL("src/components/site/CTA.tsx", repo), "utf8"),
    readFile(new URL("src/styles.css", repo), "utf8"),
    readFile(new URL("src/data/serviceFees.ts", repo), "utf8"),
  ]);
  assert.match(fees, /home-conversion-section--fees/);
  assert.match(fees, /home-fee-row--\$\{cta\}/);
  assert.match(fees, /SERVICE_FEES\.clinic/);
  assert.match(fees, /SERVICE_FEES\.homeVisit/);
  assert.match(fees, /SERVICE_FEES\.video/);
  assert.match(fees, /homepage_fees_clinic/);
  assert.match(faq, /home-conversion-section--faq/);
  assert.match(faq, /aria-expanded=\{isOpen\}/);
  assert.match(faq, /aria-controls=\{answerId\}/);
  assert.match(faqData, /Do I need a doctor's referral to book an appointment\?/);
  assert.match(faqData, /submitting a request does not itself confirm an appointment/);
  assert.match(cta, /home-conversion-section--final/);
  assert.match(cta, /home-final-cta/);
  assert.match(cta, /homepage_final_cta/);
  assert.match(cta, /MAP_DIRECTIONS_URL/);
  assert.match(cta, /MAP_EMBED_URL/);
  assert.match(cta, /WHATSAPP_CONSULT_URL/);
  assert.match(styles, /\.home-fee-row__price/);
  assert.match(styles, /\.home-faq-item__trigger/);
  assert.match(styles, /\.home-final-cta__map/);
  assert.match(styles, /@media \(max-width: 767px\)/);
  assert.match(styles, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(facts, /amount: 2000/);
  assert.match(facts, /amount: 2500/);
  assert.match(facts, /amount: 1000/);
});

test("public header keeps clinic directions accessible without loading a map iframe", async () => {
  const navbar = await readFile(new URL("src/components/site/Navbar.tsx", repo), "utf8");
  assert.match(navbar, /CLINIC_ADDRESS/);
  assert.match(navbar, /MAP_DIRECTIONS_URL/);
  assert.match(navbar, /Get directions/);
  assert.match(navbar, /<Navigation className="h-3\.5 w-3\.5"/);
  assert.doesNotMatch(navbar, /MAP_EMBED_URL/);
  assert.doesNotMatch(navbar, /Mini map showing PainFix/);
  assert.doesNotMatch(navbar, /<iframe/);
});
