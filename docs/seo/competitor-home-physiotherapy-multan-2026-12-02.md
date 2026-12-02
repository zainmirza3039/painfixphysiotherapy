# Competitor investigation: home physiotherapy in Multan

**Date:** 2 December 2026  
**Scope:** PR #197 — homepage ownership for the broad local query “Home Physiotherapy in Multan”.  
**Decision constraint:** The PainFix homepage remains the primary target for this broad query. Do not create another PainFix landing page for the same head term.

## Executive finding

PR #197 improves homepage relevance, but the original change set did not address the strongest internal SEO risk: PainFix's existing `/home-visit` page also uses the exact broad head term in its title and H1. The older `/services/home-physiotherapy` URL has a permanent redirect to `/home-visit`, so it should remain a redirect and stay out of the sitemap. The correct architecture is:

- `/`: primary ranking URL for **Home Physiotherapy in Multan** and broad local service discovery.
- `/home-visit`: supporting booking/conversion URL for requesting a visit, checking coverage, fees, scheduling and submitting the home-visit form. Retain its existing title and H1 for now. Use booking-focused CTAs and conversion content; revisit metadata only after a longer page-level GSC comparison.
- `/services/home-physiotherapy`: retain its existing permanent redirect to `/home-visit`; do not restore it as a separate indexable page.

## Competitor: HealthandPhysio

Target page supplied for this investigation:

- https://healthandphysio.com/locations/multan/home-physiotherapist

The URL architecture is a clear competitor strength: it places the location and service intent directly in the path (`/locations/multan/home-physiotherapist`). The URL also indicates a dedicated Multan home-physiotherapist landing page rather than a generic nationwide service page.

HealthandPhysio's public locations hub lists Multan and named local areas including Bosan Road, Multan Cantt, Gulgasht Colony, Shah Rukn-e-Alam and Officers Colony. This indicates a city/area landing-page architecture and gives the search engine explicit geographic context. Source: https://healthandphysio.com/locations

**Ranking evidence:** The user reports that this page is currently at the top for “home physiotherapy Multan”. This investigation records that as a user-observed SERP result, not as an independently verified fixed rank. Search positions vary by location, device, language and time. The target page could not be fully retrieved by the research crawler during this audit, so no claims are made about its complete on-page copy, schema, Core Web Vitals or internal links.

## PainFix internal URL audit

The following publicly indexed PainFix URLs were found:

| URL | Current role / issue | Required treatment |
|---|---|---|
| `/` | Homepage; currently has a home-physiotherapy section but the live indexed copy still uses “Physiotherapy at Your Doorstep” | Strengthen as primary broad local target in this PR |
| `/home-visit` | Supporting home-visit information and conversion page; currently has title and H1 “Home Physiotherapy in Multan” | Preserve title/H1 pending query-level performance review; strengthen conversion content and internal links |
| `/services/home-physiotherapy` | Old service URL; Vercel config permanently redirects it to `/home-visit` and sitemap excludes it | Keep redirect; do not re-index or create a duplicate |
| `/physiotherapy-in-multan` | Broad local landing page; redirects to homepage | Keep redirect; homepage owns broad local discovery |
| `/physiotherapist-in-multan` | Broad local landing page; redirects to homepage | Keep redirect; homepage owns broad local discovery |

The homepage, `/home-visit`, and the old service URL have all appeared in public search indexes at different crawl dates. An indexed result for a redirected URL may be stale; confirm current status with URL Inspection and live HTTP response before changing redirects.

## On-page comparison

| Factor | HealthandPhysio | PainFix before PR #197 |
|---|---|---|
| Dedicated city/service URL | Yes: `/locations/multan/home-physiotherapist` | Home visit page exists at `/home-visit` |
| Exact location + service in URL | Strong | Not present in homepage URL |
| Broad home-physio phrase in homepage section | Not established from available crawl | Section used “Physiotherapy at Your Doorstep” |
| Multan service-area context | Locations hub lists named Multan localities | Home-visit page lists Multan coverage and neighbourhoods |
| Conversion pathway | Not fully verified | Home-visit form, WhatsApp and phone |
| Published fee | Not verified on competitor target page | PKR 2,500 shown on PainFix homepage and home-visit page |

## Search Console baseline (2–29 November 2026)

The connected Search Console property reports 81 impressions, 0 clicks and an average position of 5.4 for `/home-visit` across all reported queries in this 28-day window. Query/page rows include 3 impressions across two “home physiotherapy … near me” variants. This is not enough to establish the page’s exact rank for “Home Physiotherapy in Multan”, but it is sufficient reason not to change the existing title/H1 without a longer query-level comparison.

## Backlink and authority assessment

No defensible competitor backlink totals, referring-domain counts, Authority Score/Domain Rating, or page-level link counts were available from the accessible public search results. These values are **not estimated** in this document.

To complete the backlink comparison, run both the exact competitor URL and PainFix homepage through the same provider (Ahrefs or Semrush), recording:
- Referring domains to the exact landing page and to the root domain separately.
- Dofollow referring domains and link quality/relevance.
- Top linking pages, anchor text and new/lost referring domains.
- Organic keyword footprint and estimated traffic for the exact page.
- Whether competitor links are local healthcare, directories, news, professional associations or unrelated sites.

Do not compare a competitor's page-level backlinks with PainFix's domain-wide totals. Use the same tool and scope for both sites. Google Search Console cannot reveal competitor backlink data.

## Required actions in PR #197

1. Preserve homepage title, H1, canonical and existing local discovery ownership.
2. Make the homepage home-physio section explicitly target “Home Physiotherapy in Multan” in its H2 and supporting copy.
3. Keep the homepage meta description concise and accurate; do not add unsupported claims about universal coverage or guaranteed availability.
4. Preserve `/home-visit` title/H1 for now. Strengthen booking CTAs and useful conversion content; reconsider metadata only after comparing query/page performance over a sufficient period.
5. Keep `/services/home-physiotherapy` as a permanent redirect to `/home-visit`; ensure it remains excluded from the sitemap.
6. Update the keyword-to-URL ownership document and regression tests to reflect the homepage's primary head-term ownership and the booking page's supporting role.
7. After merge and indexing, compare GSC query/page pairs for “home physiotherapy Multan”, “home physiotherapist Multan”, “physiotherapy at home Multan” and booking variants. Use a 28-day baseline and compare after Google recrawls.

## Evidence sources

- HealthandPhysio Multan home-physiotherapist page (user-supplied): https://healthandphysio.com/locations/multan/home-physiotherapist
- HealthandPhysio locations hub: https://healthandphysio.com/locations
- PainFix homepage: https://painfixphysiotherapy.com/
- PainFix home-visit booking page: https://painfixphysiotherapy.com/home-visit
- PainFix legacy service URL: https://painfixphysiotherapy.com/services/home-physiotherapy
- PainFix local physiotherapy page: https://painfixphysiotherapy.com/physiotherapy-in-multan
