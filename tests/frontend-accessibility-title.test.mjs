import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");

test("global navigation presents one appointment CTA and avoids competing floating actions", () => {
  const root = source("routes/__root.tsx");
  const navbar = source("components/site/Navbar.tsx");
  assert.ok(!root.includes("<HomeVisitFab />"));
  assert.ok(root.includes("<WhatsAppFab />"));
  assert.ok(!source("components/site/PageLayout.tsx").includes("<ConversionFab"));
  assert.ok(navbar.includes('to="/book-appointment"'));
  assert.ok(navbar.includes("Book appointment"));
  assert.ok(navbar.includes("More from PainFix"));
  assert.ok(navbar.includes("Patient Guides &amp; Blog"));
  assert.ok(navbar.includes("Clinic Gallery"));
  assert.ok(navbar.includes('className="sm:hidden">Book</span>'));
  const pageHero = source("components/site/PageHero.tsx");
  assert.ok(pageHero.includes('to="/book-appointment"'));
  assert.ok(pageHero.includes("showActions && !primaryAction"));
  assert.ok(!pageHero.includes("WhatsApp Consultation"));
  assert.ok(!pageHero.includes("Call Now"));
  const pageCTA = source("components/site/PageCTA.tsx");
  assert.ok(pageCTA.includes('to="/book-appointment"'));
  assert.ok(pageCTA.includes("contactName && whatsappUrl"));
  assert.ok(pageCTA.includes("whatsappUrl && !contactName"));
  assert.ok(pageCTA.includes("text-white/80"));
  assert.ok(!pageCTA.includes("WhatsApp Consultation"));
});

test("footer prioritises patient routes and progressively discloses secondary destinations", () => {
  const footer = source("components/site/Footer.tsx");
  assert.ok(footer.includes("Patient Care"));
  assert.ok(footer.includes('to="/book-appointment"'));
  assert.ok(footer.includes("<details"));
  assert.ok(footer.includes("More from PainFix"));
  assert.ok(footer.includes('to="/clinical-resources"'));
  assert.ok(footer.includes('to="/health-calculators"'));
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
  assert.match(styles, /\.home-hero__heading \{[\s\S]*font-size: clamp\(2\.7rem, 12vw, 4rem\)/);
  assert.match(styles, /\.home-hero__appointment,\s*\.home-hero__home-visit \{[\s\S]*width: 100%;/);
});

test("homepage location strip keeps one directions action", () => {
  const navbar = source("components/site/Navbar.tsx");
  assert.equal((navbar.match(/href=\{MAP_DIRECTIONS_URL\}/g) ?? []).length, 1);
  assert.ok(!navbar.includes("Get Directions"));
});

test("global navigation keeps booking primary and restores WhatsApp as a discreet edge-mounted secondary action", () => {
  const root = source("routes/__root.tsx");
  const navbar = source("components/site/Navbar.tsx");
  const whatsapp = source("components/site/WhatsAppFab.tsx");
  assert.ok(root.includes("<WhatsAppFab />"));
  assert.ok(root.includes('from "@/components/site/WhatsAppFab"'));
  assert.ok(navbar.includes('to="/book-appointment"'));
  assert.ok(navbar.includes("Book appointment"));
  assert.ok(whatsapp.includes('data-cta-location="whatsapp_edge_tab"'));
  assert.ok(whatsapp.includes("right-0 top-[42%]"));
  assert.ok(whatsapp.includes("translate-x-3"));
  assert.ok(whatsapp.includes("hover:translate-x-0"));
  assert.ok(whatsapp.includes("focus-visible:translate-x-0"));
  assert.ok(whatsapp.includes("shadow-[0_0_16px_rgba(0,168,89,0.24)]"));
  assert.ok(whatsapp.includes("hover:shadow-[0_0_22px_rgba(0,168,89,0.38)]"));
  assert.ok(whatsapp.includes('aria-label="Chat with PainFix on WhatsApp"'));
  assert.ok(whatsapp.includes('pathname === "/book-appointment"'));
  assert.ok(!whatsapp.includes("rounded-full"));
  assert.ok(!source("components/site/PageLayout.tsx").includes("<ConversionFab"));
});
