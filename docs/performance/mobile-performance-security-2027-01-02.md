# PainFix mobile performance and security pass

Date: 2 January 2027  
Branch: `perf/pr-311-mobile-performance-security`

## Scope

Reduce third-party work before the visitor reaches the review section, defer non-essential analytics network transfer, stabilize clinician portrait layout, correct the clinic CTA contrast, clarify WhatsApp link names, and add compatible security response headers.

## Applied

- The Google review partner script is requested only when its embed approaches the viewport (320px root margin). The Google Business Profile link remains available immediately.
- GA4 continues to queue page-view and contact/booking events immediately, but the external `gtag.js` request is deferred until page load/idle or the visitor's first meaningful interaction.
- Shared clinician portrait markup declares 400 × 500 intrinsic dimensions. Existing homepage/team CSS continues to control the rendered crop.
- The homepage clinic appointment CTA now uses the semantic secondary color token. In the current light-theme token map this resolves to `#007A43` with white foreground rather than the brighter green that failed contrast.
- Contact, home-visit and footer WhatsApp destinations have distinct accessible names.
- Vercel responses receive HSTS, X-Frame-Options, COOP, nosniff and Referrer-Policy headers. COOP uses `same-origin-allow-popups` to avoid needlessly severing the external Calendly popup flow.
- Existing `/assets/` immutable build caching is preserved. Current local `/clinicians/` files receive a one-day browser cache and seven-day stale-while-revalidate window; this is intentionally not immutable because the current file names are not content-hashed.

## Verified existing configuration; no duplicate change made

- Vercel already has the apex domain verified and `www.painfixphysiotherapy.com` verified with a 301 redirect to the apex.
- The booking page already uses shared `SERVICE_FEES` data and shows the 45–60 minute initial assessment / 30–45 minute follow-up durations.
- Clarity is already deferred until page load/idle; font CSS requests `display=swap` and is loaded non-blocking.
- Contact and home-visit honeypots are already off-screen, hidden from assistive technology and removed from keyboard tab order.
- The footer copyright year is computed at runtime. Secondary destinations are already behind a disclosure.
- The root route defines MedicalClinic / LocalBusiness structured data and opening hours for Monday–Saturday. Sunday policy has deliberately not been changed.

## Portrait-byte optimization limitation

The live published profiles identify the three remaining portraits in the Supabase `clinician-photos` bucket. Their source bytes are not available through the connected repository/runtime tools in this task, so this branch does not fabricate or substitute headshots. The connected Supabase organization is on the Free plan; the Supabase image-transformation API is Pro-plan-and-above, so a runtime transform URL is not a valid workaround. Replacing those three remote files with locally hosted compressed WebP assets remains blocked until the original portrait files can be provided for processing. No clinician profile rows or storage objects were changed.

## Deliberately not changed

- No Content-Security-Policy was introduced. X-Frame-Options provides the audit's clickjacking-header alternative; a strict CSP requires a complete inventory of inline scripts and external integrations, followed by browser-level validation.
- The HSTS header includes the preload directive, but the domain has not been submitted to the browser preload list.
- No Sunday-hours, Google review count, clinician qualifications, availability promises, or homepage meta-description changes were made.
- Main application CSS was not inlined or aggressively purged: this pass did not establish safe critical-CSS extraction or route-level CSS removal.
- A live Google Rich Results Test and post-deployment mobile CrUX measurement require a public deployment; they are not claimed as completed by source tests.

## Regression checks

The added tests cover lazy review loading, intrinsic portrait dimensions, CTA token mapping, WhatsApp accessible names, deferred GA4 loading, Vercel headers/cache policy, existing honeypot behavior, and preservation of current font/clinic-entity setup.


## Optimistic admin interactions

Appointment creation and editing now update the admin appointment list cache immediately while the Supabase mutation is pending. A rejected save restores the exact previous list snapshot, surfaces the server error, and the list is revalidated. The appointment is only treated as persisted after Supabase confirms the write. Existing optimistic status/delete flows for appointments, home visits, messages, patients, media, gallery, users, blog posts and fitness content remain in place.
