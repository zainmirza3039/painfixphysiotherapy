/* eslint-disable prettier/prettier */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("live SEO audit is an authenticated admin-only server function", () => {
  const audit = source("src/admin/seo-audit.functions.ts");
  assert.ok(audit.includes('createServerFn({ method: "POST" })'));
  assert.ok(audit.includes(".middleware([requireSupabaseAuth])"));
  assert.ok(audit.includes("assertSeoAuditAdmin(context)"));
  assert.ok(audit.includes('_role: "admin"'));
  assert.ok(audit.includes('_role: "super_admin"'));
});

test("crawler is restricted to PainFix and bounded against runaway requests", () => {
  const audit = source("src/admin/seo-audit.functions.ts");
  assert.ok(audit.includes('const SITE_ORIGIN = "https://painfixphysiotherapy.com"'));
  assert.ok(audit.includes("url.hostname.toLowerCase() === SITE_HOST"));
  assert.ok(audit.includes('redirect: "manual"'));
  assert.ok(audit.includes("AbortSignal.timeout(REQUEST_TIMEOUT_MS)"));
  assert.ok(audit.includes("const MAX_PAGES = 25"));
  assert.ok(audit.includes("const MAX_LINK_CHECKS = 20"));
  assert.ok(audit.includes("const MAX_HTML_BYTES = 1_000_000"));
});

test("audit checks live technical and on-page SEO signals with URL-level evidence", () => {
  const audit = source("src/admin/seo-audit.functions.ts");
  for (const signal of [
    "robots.txt",
    "sitemap.xml",
    "Missing page title",
    "Missing meta description",
    "Missing H1 heading",
    "Missing canonical URL",
    "noindex",
    "Duplicate page titles",
    "Broken internal link",
    "Slow HTML response during audit",
  ]) {
    assert.ok(audit.includes(signal), "Missing live audit check: " + signal);
  }
  assert.ok(audit.includes("evidence:"));
  assert.ok(audit.includes("recommendation:"));
});

test("live audit checks local medical-business schema and Multan location signals", () => {
  const audit = source("src/admin/seo-audit.functions.ts");
  for (const signal of [
    "MedicalClinic",
    "MedicalBusiness",
    "MedicalOrganization",
    "HealthAndBeautyBusiness",
    "No LocalBusiness or medical-clinic structured data found",
    "Local business schema is missing key NAP properties",
    "Structured address does not identify Multan",
    "Homepage lacks a visible Multan location signal",
    "addressLocality",
  ]) {
    assert.ok(audit.includes(signal), "Missing local SEO check: " + signal);
  }
  assert.ok(audit.includes('type") ?? "").toLowerCase() === "application/ld+json"'));
  assert.ok(audit.includes("JSON.parse(script[2])"));
});

test("analysis report exposes rescan controls and separates crawl data from Google metrics", () => {
  const page = source("src/routes/_authenticated/admin.reports.tsx");
  assert.ok(page.includes("Live Website SEO Audit"));
  assert.ok(page.includes("Rescan website"));
  assert.ok(page.includes("painfix-live-seo-audit"));
  assert.ok(page.includes("Google index coverage, impressions, clicks and rankings require connected Search Console data"));
  assert.ok(page.includes("Core Web Vitals require field or lab performance data"));
});
