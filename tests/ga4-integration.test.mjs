import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);

test("GA4 loads only on the canonical PainFix production host", async () => {
  const source = await readFile(new URL("src/routes/__root.tsx", repo), "utf8");
  assert.match(source, /const GA4_MEASUREMENT_ID = "G-91JS1V1T9E"/);
  assert.match(source, /host !== \$\{JSON\.stringify\(CLARITY_HOST\)\}/);
  assert.match(source, /googletagmanager\.com\/gtag\/js\?id=/);
  assert.match(source, /send_page_view: false/);
});

test("GA4 excludes private routes and sends query-free SPA page views", async () => {
  const source = await readFile(new URL("src/routes/__root.tsx", repo), "utf8");
  assert.ok(
    source.includes(
      "if (/^\\/(admin|patient|portal|sign-in|login)(\\/|$)/.test(pathname)) return;",
    ),
  );
  assert.match(source, /analyticsWindow\.gtag\?\.\("event", "page_view"/);
  assert.match(source, /page_location: window\.location\.origin \+ pathname/);
  assert.doesNotMatch(source, /page_location: window\.location\.href/);
});

test("GA4 records phone and WhatsApp clicks as contact intent, not submitted leads", async () => {
  const source = await readFile(new URL("src/routes/__root.tsx", repo), "utf8");
  assert.match(source, /window\.gtag\("event", "contact_click"/);
  assert.match(source, /contact_method: contactMethod/);
  assert.match(source, /cta_location: link\.dataset\.ctaLocation \|\| "unspecified"/);
  assert.match(source, /href\.includes\("wa\.me"\)/);
  assert.match(source, /href\.includes\("api\.whatsapp\.com"\)/);
  assert.match(source, /appointment_cta_click/);
  assert.match(source, /cta_location: link\.dataset\.ctaLocation \|\| "unspecified"/);
  assert.match(source, /appointment_details_ready/);
  assert.doesNotMatch(source, /window\.gtag\("event", "generate_lead"/);
  assert.match(source, /transport_type: "beacon"/);
  assert.doesNotMatch(source, /form\.elements|FormData\(form\)|event\.target\.value/);
});

test("home-visit lead is recorded only after the request is successfully created", async () => {
  const source = await readFile(new URL("src/components/site/HomeVisitForm.tsx", repo), "utf8");
  const failedSubmissionGuard = source.indexOf('if (result.status === "error")');
  const event = source.indexOf('analyticsWindow.gtag?.("event", "generate_lead"');
  assert.ok(failedSubmissionGuard >= 0 && event > failedSubmissionGuard);
  assert.match(
    source,
    /window\.location\.assign\(\s*bookingWhatsAppUrl\("multan", values, whatsappUrl \?\? WHATSAPP_URL, "home_visit"\),\s*\)/,
  );
  assert.match(source, /lead_method: "home_visit_form"/);
  assert.match(
    source,
    /if \(result\.status === "error"\)[\s\S]*?window\.location\.assign\(\s*bookingWhatsAppUrl\("multan", values, whatsappUrl \?\? WHATSAPP_URL, "home_visit"\),\s*\)/,
  );
  assert.match(source, /lead_type: "home_visit"/);
  assert.doesNotMatch(source, /values\.full_name.*gtag|values\.phone.*gtag/);
});

test("website contact lead is recorded only after the contact submission succeeds", async () => {
  const source = await readFile(new URL("src/components/site/ContactForm.tsx", repo), "utf8");
  const insert = source.indexOf('supabase.from("contact_submissions").insert');
  const event = source.indexOf('analyticsWindow.gtag?.("event", "generate_lead"');
  assert.ok(insert >= 0 && event > insert);
  assert.match(source, /lead_method: "contact_form"/);
  assert.match(source, /lead_type: "website_contact"/);
  assert.match(source, /page_path: window.location.pathname/);
  assert.doesNotMatch(source, /values\.(?:name|email|phone|message).*gtag/);
});

test("booking handoff is tracked separately from a confirmed lead and excludes form data", async () => {
  const analytics = await readFile(new URL("src/lib/analytics.ts", repo), "utf8");
  const booking = await readFile(new URL("src/components/site/CityBookingForm.tsx", repo), "utf8");
  const homeVisit = await readFile(new URL("src/components/site/HomeVisitForm.tsx", repo), "utf8");

  assert.match(analytics, /"event", "booking_request_handoff"/);
  assert.match(analytics, /booking_city: city/);
  assert.match(analytics, /booking_service: service/);
  assert.match(analytics, /handoff_destination: "whatsapp"/);
  assert.match(analytics, /transport_type: "beacon"/);
  assert.doesNotMatch(analytics, /full_name|phone|address|medical_condition|notes/);
  assert.match(booking, /trackBookingRequestHandoff\("multan", service\)/);
  assert.match(homeVisit, /trackBookingRequestHandoff\("multan", "home_visit"\)/);
  assert.equal(
    (homeVisit.match(/trackBookingRequestHandoff\("multan", "home_visit"\)/g) || []).length,
    3,
  );
});
