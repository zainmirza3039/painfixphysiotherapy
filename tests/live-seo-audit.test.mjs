import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("live SEO audit is an authenticated admin-only server function", () => {
  const audit = source("src/admin/seo-audit.functions.ts");
  assert.match(audit, /createServerFn\\(\\{ method: "POST" \\}\\)/);
  assert.match(audit, /\\.middleware\\(\\[requireSupabaseAuth\\]\\)/);
  assert.match(audit, /assertSeoAuditAdmin\\(context\\)/);
  assert.match(audit, /_role: "admin"/);
  assert.match(audit, /_role: "super_admin"/);
});

test("crawler is restricted to PainFix and bounded against runaway requests", () => {
  const audit = source("src/admin/seo-audit.functions.ts");
  assert.match(audit, /const SITE_ORIGIN = "https:\\/\\/painfixphysiotherapy\\.com"/);
  assert.match(audit, /url\\.hostname\\.toLowerCase\\(\\) === SITE_HOST/);
  assert.match(audit, /redirect: "manual"/);
  assert.match(audit, /AbortSignal\\.timeout\\(REQUEST_TIMEOUT_MS\\)/);
  assert.match(audit, /const MAX_PAGES = 25/);
  assert.match(audit, /const MAX_LINK_CHECKS = 20/);
  assert.match(audit, /const MAX_HTML_BYTES = 1_000_000/);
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
  assert.match(audit, /evidence:/);
  assert.match(audit, /recommendation:/);
});

test("analysis report exposes rescan controls and separates crawl data from Google metrics", () => {
  const page = source("src/routes/_authenticated/admin.reports.tsx");
  assert.match(page, /Live Website SEO Audit/);
  assert.match(page, /Rescan website/);
  assert.match(page, /painfix-live-seo-audit/);
  assert.match(page, /Google index coverage, impressions, clicks and rankings require connected Search Console data/);
  assert.match(page, /Core Web Vitals require field or lab performance data/);
});
