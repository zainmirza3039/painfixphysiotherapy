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
  assert.match(source, /href\.includes\("wa\.me"\)/);
  assert.match(source, /href\.includes\("api\.whatsapp\.com"\)/);
  assert.match(source, /appointment_cta_click/);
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
    /window\.location\.assign\(bookingWhatsAppUrl\("multan", values, WHATSAPP_URL, "home_visit"\)\)/,
  );
  assert.match(source, /lead_method: "home_visit_form"/);
  assert.match(
    source,
    /if \(result\.status === "error"\)[\s\S]*?window\.location\.assign\(bookingWhatsAppUrl\("multan", values, WHATSAPP_URL, "home_visit"\)\)/,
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
