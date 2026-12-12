import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");

test("home-visit floating CTA uses its visible translated label and compact placement", () => {
  const fab = source("components/site/HomeVisitFab.tsx");
  assert.ok(fab.includes("aria-label={t.actions.bookHomeVisit}"));
  assert.ok(fab.includes('<span className="sr-only">{t.actions.bookHomeVisit}</span>'));
  assert.ok(fab.includes("h-12 w-12"));
  assert.ok(fab.includes("rounded-full"));
  assert.ok(fab.includes("right-[calc(env(safe-area-inset-right,0px)+1.25rem)]"));
  assert.ok(fab.includes("bottom-[calc(env(safe-area-inset-bottom,0px)+6.5rem)]"));
  assert.ok(fab.includes("floating-cta-glow"));
});

test("floating contact actions are mounted once at the root and remain compact", () => {
  const root = source("routes/__root.tsx");
  assert.ok(root.includes("<HomeVisitFab />"));
  assert.ok(root.includes("<WhatsAppFab />"));
  assert.ok(source("components/site/WhatsAppFab.tsx").includes("h-14 w-14"));
  assert.ok(source("components/site/WhatsAppFab.tsx").includes("rounded-full"));
  assert.ok(!source("routes/index.tsx").includes("<WhatsAppFab />"));
  assert.ok(!source("routes/home-visit.tsx").includes("<WhatsAppFab />"));
});

test("route transitions use a shared skeleton with a short anti-flash threshold", () => {
  const router = source("router.tsx");
  assert.ok(router.includes("defaultPendingComponent: PageSkeleton"));
  assert.ok(router.includes("defaultPendingMs: 250"));
  assert.ok(router.includes("defaultPendingMinMs: 350"));
  assert.ok(source("components/site/PageSkeleton.tsx").includes('aria-busy="true"'));
});

test("home-visit card and clinic home link derive their names from visible content", () => {
  const card = source("components/site/HomePhysio.tsx");
  assert.ok(!card.includes("aria-label={t.actions.requestVisit}"));
  const navbar = source("components/site/Navbar.tsx");
  assert.ok(!navbar.includes('aria-label="PainFix Physiotherapy Clinic home"'));
  assert.match(navbar, /src="\/painfix-logo-96\.webp"\s+alt="PainFix Physiotherapy Clinic logo"/);
});

test("Google review accessible name includes its configurable visible label", () => {
  const review = source("components/site/GoogleReviewButton.tsx");
  assert.ok(review.includes("aria-label={`${label} (opens in a new tab)`}"));
});

test("stroke condition retains its visible title and distinct recovery metadata", () => {
  const conditions = source("data/conditions.ts");
  assert.match(
    conditions,
    /title: "Stroke Rehabilitation",[\s\S]*?metaTitle: "Stroke Rehabilitation in Multan | Physiotherapy — PainFix"/,
  );
});

test("footer retains main's newer inverse contrast treatment without obsolete overrides", () => {
  const footer = source("components/site/Footer.tsx");
  assert.ok(footer.includes("text-inverse-accent"));
  assert.ok(footer.includes("bg-white px-4 py-2 text-sm font-semibold text-brand-navy"));
  assert.ok(!footer.includes("footer-aa-green"));
  assert.ok(!source("styles.css").includes("footer-aa-green"));
});

test("admin shell polls unread enquiries and exposes notification indicators", () => {
  const shell = source("components/admin/AdminShell.tsx");
  assert.match(shell, /queryKey: \["admin", "inbox-notifications", isAdmin, isStaff\]/);
  assert.ok(shell.includes("refetchInterval: 15000"));
  assert.ok(shell.includes('.from("contact_submissions")'));
  assert.ok(shell.includes('.from("home_visit_requests")'));
  assert.ok(shell.includes("aria-label={"));
  assert.ok(shell.includes("admin-nav-link__count"));
  assert.ok(shell.includes("admin-notification-dot"));
});

test("admin dashboard metrics use compact data-led cards", () => {
  const card = source("components/admin/StatCard.tsx");
  assert.ok(card.includes("admin-stat-card"));
  assert.ok(card.includes("admin-stat-card__top"));
  assert.ok(card.includes("admin-stat-card__label"));
  assert.ok(card.includes("tabular-nums"));
});

test("mobile homepage hero keeps its heading and appointment actions inside the viewport", () => {
  const styles = source("styles.css");
  assert.match(
    styles,
    /width: calc\(100% - 2\.5rem\);[\s\S]*font-size: clamp\(1\.8rem, 7\.2vw, 2\.35rem\)/,
  );
  assert.match(
    styles,
    /\.home-hero__appointment,[\s\S]*\.home-hero__home-visit \{[\s\S]*width: 100%;[\s\S]*overflow-wrap: anywhere;/,
  );
  assert.match(styles, /\.floating-cta-glow \{\s*animation: none;/);
});

test("homepage location strip keeps one directions action", () => {
  const navbar = source("components/site/Navbar.tsx");
  assert.equal((navbar.match(/href=\{MAP_DIRECTIONS_URL\}/g) ?? []).length, 1);
  assert.ok(!navbar.includes("Get Directions"));
});
