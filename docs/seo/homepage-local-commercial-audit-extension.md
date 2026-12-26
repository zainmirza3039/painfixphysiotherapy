# Homepage local-commercial SEO audit extension

**Branch:** `seo/homepage-local-commercial-audit-extension`  
**Base:** `main`  
**Primary URL:** `/`  
**Primary commercial query:** best physiotherapist in Multan  
**Supporting discovery query:** best physiotherapy options in Multan

## Strategy

Keep the homepage as the owner of broad local commercial discovery. Retain the established title and H1 rather than forcing an exact-match phrase into every heading:

- Title: `Best Physiotherapist in Multan | PainFix Clinic`
- H1: `Physiotherapist in Multan`
- Canonical: `https://painfixphysiotherapy.com/`

The audit's missing phrase is addressed in the meta description, the existing treatment-services introduction and a relevant FAQ. This adds query coverage without making an unsupported claim that PainFix is objectively the best provider.

## Changes in this extension

1. Update the homepage meta description and keep Open Graph / Twitter descriptions synchronized from the same route metadata.
2. Add the existing treatment-services component to the homepage; do not create a competing services landing URL.
3. Explain the choice of physiotherapy options in assessment-led terms and link users to the existing service pages.
4. Add a practical FAQ explaining that the appropriate clinician and treatment depend on assessment, history and goals.
5. Add regression assertions for the metadata, services section, FAQ and unchanged local intent / booking paths.

## Audit findings: correct versus false-positive

- Existing clinician qualifications, patient reviews, Google review widget, phone link and Google Business Profile link should be preserved.
- The privacy policy already exists at `/privacy`; improve its discoverability only if footer/navigation inspection shows it is not linked.
- Do not add a duplicate testimonial or pricing section: homepage already contains both.
- Do not add claims of accreditation, awards, licensure, certification, insurance, bonding, guarantees or warranties unless documentary evidence is supplied and the claim is legally accurate.
- Do not invent clinician credentials or outcome statistics.

## Local entity coverage

Verified location references currently available in the site:
- PainFix Physiotherapy Clinic, Usman Raja Market, near Khair Ul Maarif School, Shalimar Colony, Multan.
- Home visits are offered across Multan, with travel coverage and clinician availability confirmed before scheduling.

The audit lists Gulgasht, DHA, Cantt and Bukhari Colony as missing neighbourhoods. Do not publish these as confirmed service areas until the clinic verifies operational coverage for each. If verified, add one concise service-area sentence and a corresponding FAQ; do not create thin neighbourhood landing pages or repeat the list unnaturally.

## Remaining QA gates

- Run unit tests, typecheck, lint and production build.
- Check homepage title, description, H1, canonical, OG/Twitter metadata and FAQ JSON-LD.
- Confirm all six treatment cards resolve to existing service routes.
- Check mobile card layout, image alt text, dark mode and CTA visibility.
- Verify the clinic address, phone, hours, map link, fees and booking destinations against the live source of truth.
- Confirm privacy policy is discoverable from the footer.
- Re-run the same SEO audit after preview deployment and compare the same checks.

## Measurement

Capture a pre-release Search Console baseline for the homepage URL and Pakistan / Web search:

- best physiotherapist in Multan
- physiotherapist in Multan
- physiotherapy in Multan
- best physiotherapy options in Multan
- home physiotherapy Multan

Compare impressions, clicks, CTR and average position after 28 days, then again after 56 days if the sample remains small. Track actual Calendly bookings and received WhatsApp enquiries separately; CTA clicks are not completed enquiries.

## Release guardrails

No production merge or deployment until CI passes and preview QA is complete. Keep the homepage title, H1, canonical, schema entity, redirects, sitemap and booking destinations stable during the measurement window. Do not stack another metadata change before enough data accumulates.
