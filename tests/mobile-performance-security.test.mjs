import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("Google reviews load only as the reviews section approaches the viewport", async () => {
  const source = await read("src/components/site/GoogleReviews.tsx");
  assert.match(source, /new IntersectionObserver/);
  assert.match(source, /rootMargin: "320px 0px"/);
  assert.match(source, /script.src = GOOGLE_REVIEWS_WIDGET_SRC/);
  assert.match(source, /ref=\{widgetRef\}/);
  assert.doesNotMatch(source, /<script[\s\S]*?grwidget\.com\/v1\/grwidget\.js/);
  assert.match(source, /GOOGLE_BUSINESS_PROFILE_URL/);
});

test("clinician portrait markup reserves a portrait aspect ratio", async () => {
  const source = await read("src/components/site/ClinicianPortrait.tsx");
  assert.match(source, /width=\{400\}/);
  assert.match(source, /height=\{500\}/);
  assert.match(source, /loading=\{loading\}/);
  assert.match(source, /decoding="async"/);
});

test("clinic appointment CTA uses the high-contrast green action token", async () => {
  const [city, styles] = await Promise.all([
    read("src/components/site/CityServices.tsx"),
    read("src/styles.css"),
  ]);
  assert.match(city, /bg-secondary px-4 py-2\.5 text-sm font-semibold text-secondary-foreground/);
  assert.match(styles, /--brand-green-action:\s*#007a43/i);
  assert.match(styles, /--secondary:\s*var\(--brand-green-action\)/);
});

test("WhatsApp links in clinic, home visit and footer contexts have descriptive accessible names", async () => {
  const [contact, homeVisit, footer] = await Promise.all([
    read("src/components/site/Contact.tsx"),
    read("src/routes/home-visit.tsx"),
    read("src/components/site/Footer.tsx"),
  ]);
  assert.match(contact, /aria-label="Message PainFix clinic reception on WhatsApp"/);
  assert.match(homeVisit, /aria-label="Ask about a home physiotherapy visit on WhatsApp"/);
  assert.match(
    homeVisit,
    /aria-label="Message PainFix to confirm home-visit availability on WhatsApp"/,
  );
  assert.match(footer, /aria-label="Message PainFix about physiotherapy appointments on WhatsApp"/);
});

test("GA4 queues interaction events before deferring its external script", async () => {
  const source = await read("src/routes/__root.tsx");
  const start = source.indexOf("const GA4_SCRIPT =");
  const end = source.indexOf("`;", start);
  const ga4 = source.slice(start, end);
  assert.match(ga4, /window\.gtag\("config", "\$\{GA4_MEASUREMENT_ID\}"/);
  assert.match(ga4, /function loadGA4\(\)/);
  assert.match(ga4, /window\.requestIdleCallback\(loadGA4, \{ timeout: 5000 \}\)/);
  assert.match(ga4, /window\.addEventListener\("load", scheduleGA4/);
  assert.match(ga4, /window\.addEventListener\(type, loadGA4/);
  assert.match(ga4, /script\.src = "https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=/);
});

test("Vercel response headers include security controls and preserve asset caching", async () => {
  const config = JSON.parse(await read("vercel.json"));
  const global = config.headers.find((entry) => entry.source === "/(.*)");
  const assets = config.headers.find((entry) => entry.source === "/assets/(.*)");
  const clinicians = config.headers.find((entry) => entry.source === "/clinicians/(.*)");
  assert.ok(global);
  const header = (name) =>
    global.headers.find((item) => item.key.toLowerCase() === name.toLowerCase())?.value;
  assert.match(
    header("Strict-Transport-Security"),
    /max-age=63072000; includeSubDomains; preload/,
  );
  assert.equal(header("X-Frame-Options"), "SAMEORIGIN");
  assert.equal(header("Cross-Origin-Opener-Policy"), "same-origin-allow-popups");
  assert.equal(header("X-Content-Type-Options"), "nosniff");
  assert.equal(header("Referrer-Policy"), "strict-origin-when-cross-origin");
  assert.equal(
    assets.headers.find((item) => item.key === "Cache-Control")?.value,
    "public, max-age=31536000, immutable",
  );
  assert.equal(
    clinicians.headers.find((item) => item.key === "Cache-Control")?.value,
    "public, max-age=86400, stale-while-revalidate=604800",
  );
});

test("existing contact and home-visit honeypots stay hidden and untabbable", async () => {
  const [contact, homeVisit] = await Promise.all([
    read("src/components/site/ContactForm.tsx"),
    read("src/components/site/HomeVisitForm.tsx"),
  ]);
  assert.match(
    contact,
    /aria-hidden[\s\S]*?className="absolute left-\[-9999px\][\s\S]*?tabIndex=\{-1\}/,
  );
  assert.match(
    homeVisit,
    /aria-hidden="true"[\s\S]*?className="absolute left-\[-9999px\][\s\S]*?tabIndex=\{-1\}/,
  );
});

test("existing font and clinic structured-data configuration remains intact", async () => {
  const source = await read("src/routes/__root.tsx");
  assert.match(source, /fonts\.googleapis\.com\/css2\?family=.*display=swap/);
  assert.match(source, /window\.requestIdleCallback\(loadClarity/);
  assert.match(source, /"@type": \["MedicalClinic", "LocalBusiness"\]/);
  assert.match(source, /openingHoursSpecification/);
});
