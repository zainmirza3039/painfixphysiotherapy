# PainFix local keyword implementation map — 22 December 2026

**Market:** Multan, Punjab, Pakistan  
**Evidence:** Google Search Console query + page report, 18 September–18 December 2026 (670 query/page rows), plus the user's SmallSEOTools long-tail export dated 21 December 2026.  
**Purpose:** Apply relevant keyword intent to existing URLs without creating duplicate landing pages or disturbing established rankings.

## Evidence rules

1. Google Search Console query/page data is the first-party evidence of what already generates impressions and clicks.
2. The SmallSEOTools export is a discovery list only. It does not establish Multan search volume, keyword difficulty, or patient demand.
3. Do not infer search volume from keyword suggestions or fabricate traffic forecasts.
4. One coherent intent cluster has one preferred URL. Informational and treatment intents may use different existing URLs for the same condition.
5. Do not create pages for irrelevant geography, jobs, degrees, courses, competitor names, or services PainFix does not provide.

## Priority map

| Priority | Query / intent cluster | Preferred existing URL | Action |
|---|---|---|---|
| 1 | physiotherapist in Multan; best physiotherapist in Multan; physiotherapy clinic in Multan; physiotherapy Multan | `/` | Homepage owns broad local commercial discovery. Keep current title, H1, canonical and hero. |
| 2 | Shalimar Colony physiotherapy clinic; PainFix Physiotherapy Clinic | `/` and `/contact` | Use verified clinic location and contact details naturally. No separate Shalimar Colony page. |
| 3 | Explicit local treatment intent: back pain treatment in Multan | `/conditions/back-pain` | The condition page owns assessment and treatment searches with clear local/commercial intent. |
| 4 | kamar dard; kamar dard ka ilaj; kamar dard ki exercise; kamar dard exercise | `/blog/best-exercises-for-lower-back-pain` | These Roman Urdu queries currently surface on the established exercise article in GSC. Preserve its URL and current query ownership during observation; do not force generic queries onto the condition page. |
| 5 | kamar dard symptoms; kamar dard ki wajah | `/blog/kamar-dard-kab-serious-hota-hai` | Symptoms, causes and red-flag education. Keep distinct from treatment and exercise intent. |
| 6 | gardan dard; neck pain treatment | `/conditions/neck-pain` | Treatment and assessment intent. |
| 7 | gardan ke dard ki exercise | `/blog/best-exercises-for-neck-pain` | Exercise and self-management intent. |
| 8 | gardan ki nas dabne ka ilaj | `/blog/cervical-radiculopathy-treatment` and relevant cervical condition page | Nerve-root education; do not route to generic neck exercise content. |
| 9 | physiotherapy appointment; clinic appointment Multan | `/book-appointment` | Conversion intent only; do not compete with homepage for generic clinic discovery. |
| 10 | home physiotherapist; home visit physiotherapy Multan | `/home-visit` | Coverage, suitability, fees and home-visit request intent. |
| 11 | dry needling in Multan | `/services/dry-needling` | Dedicated existing service page. |
| 12 | acupuncture in Multan | `/services/acupuncture` | Dedicated existing service page. |
| 13 | knee pain treatment | `/conditions/knee-pain` | Treatment intent. |
| 14 | frozen shoulder treatment | `/conditions/frozen-shoulder` | Condition-specific assessment and treatment intent. |
| 15 | sciatica treatment | `/conditions/sciatica` | Sciatica and radiating leg-pain treatment intent. |
| 16 | tennis elbow treatment | `/conditions/tennis-elbow` | Condition-specific treatment intent. |

## Current GSC signals

| Query / page | Impressions | Clicks | Average position |
|---|---:|---:|---:|
| Homepage — `painfix physiotherapy clinic` | 48 | 12 | 2.7 |
| Homepage — `physiotherapist multan` | 56 | 0 | 10.3 |
| Homepage — `physiotherapy multan` | 74 | 2 | 9.5 |
| Homepage — `physiotherapy in multan` | 29 | 0 | 11.0 |
| Homepage — `best physiotherapist in multan` | 22 | 0 | 13.1 |
| Homepage — `best physiotherapist multan` | 23 | 0 | 16.0 |
| Back exercise article — `kamar dard ki exercise` | 470 | 3 | 8.2 |
| Back exercise article — `kamar dard exercise` | 578 | 2 | 7.5 |
| Back exercise article — `kamar dard` | 143 | 1 | 8.8 |
| Neck exercise article — `gardan ke dard ki exercise` | 13 | 1 | 6.7 |
| Cervical radiculopathy article — `gardan ki nas dabne ka ilaj` | 6 | 1 | 4.5 |
| Home-visit page — `home physiotherapy services near me` | 4 | 1 | 3.5 |

Small impression counts are directional, not proof of a stable ranking or a guaranteed opportunity. Compare like-for-like Search Console date ranges and filters.

## Homepage snippet change

Updated only the homepage meta description to:

> Find a physiotherapist in Multan at PainFix in Shalimar Colony. Care for back and neck pain, sciatica, sports injuries and stroke rehabilitation. Book today.

The description is 157 characters. It adds the verified local area while retaining the primary local phrase, representative service scope and a clear action. The homepage title, H1, canonical, schema, route, page structure and booking links remain unchanged. CTR improvement is a hypothesis to measure, not a promise.

## Terms to exclude from PainFix targeting

- Jobs in Multan, Lahore or Islamabad.
- Physiotherapy colleges, courses, degrees and university admissions.
- Tamil Nadu or other irrelevant geographies.
- Ultrasound centres and unrelated diagnostic services.
- “Famous physiotherapist in Pakistan” and other unsupported nationwide notoriety terms.
- “Best female physiotherapist in Multan” unless a currently available female clinician's public profile and appointment availability are verified.
- Malformed or duplicated suggestions such as “dard gardan dard”.
- Any service or condition for which PainFix does not have a verified service and clinically reviewed page.

## Release and measurement guardrails

- Preserve `/`, `/book-appointment`, `/home-visit`, existing condition URLs and established article URLs.
- Preserve the retired local URLs and their existing 404/redirect decisions. Do not restore retired landing pages.
- Do not change clinic hours: Monday–Saturday, 11:00 AM–4:00 PM; Sunday by appointment.
- Do not add repetitive exact-match keywords to headings, FAQs, image alt text or footer copy.
- Run tests, TypeScript, ESLint and production build before merge.
- After release, compare the same Search Console query/page filters over a sufficiently long period; separately track received enquiries and confirmed/attended assessments. CTA clicks are not completed bookings.
