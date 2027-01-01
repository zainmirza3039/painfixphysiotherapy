# PainFix keyword clusters and GSC ownership — 17 December 2026

**Market:** Multan, Pakistan  
**Evidence window:** 13 September–13 December 2026 (Google Search Console, web search, final data)  
**Purpose:** Assign each search intent to one existing URL, prioritise real impressions, and prevent keyword cannibalisation. This is an implementation map, not a claim that every candidate has verified search volume.

## 1. What the first-party data shows

The connected Search Console property is `sc-domain:painfixphysiotherapy.com`. The query/page report returned 181 rows with at least 3 impressions in the selected period. The page opportunity report joined Search Console with GA4 landing-page data; its scores are prioritisation aids, not ranking forecasts.

| Query | Current URL | Impressions | Clicks | Avg. position | Decision |
|---|---|---:|---:|---:|---|
| physiotherapist in multan | `/` | 58 | 1 | 14.4 | Homepage remains primary owner; improve local relevance without changing H1/title casually |
| physiotherapist multan | `/` | 56 | 0 | 10.3 | Homepage |
| physiotherapy multan | `/` | 74 | 2 | 9.5 | Homepage |
| best physiotherapist in multan | `/` | 21 | 0 | 12.7 | Homepage secondary variant |
| best physiotherapist multan | `/` | 23 | 0 | 16.0 | Homepage secondary variant |
| physiotherapy in multan | `/` | 30 | 0 | 10.9 | Homepage |
| physiotherapist near me | `/` | 28 | 0 | 5.5 | Homepage / Google Business Profile |
| physiotherapy near me | `/` | 8 | 0 | 3.5 | Homepage / Google Business Profile |
| kamar dard ki exercise | `/blog/best-exercises-for-lower-back-pain` | 454 | 3 | 8.3 | Protect exercise article; improve snippet relevance |
| kamar dard exercise | `/blog/best-exercises-for-lower-back-pain` | 554 | 1 | 7.4 | Protect exercise article; improve snippet relevance |
| kamar exercise | `/blog/best-exercises-for-lower-back-pain` | 203 | 0 | 8.2 | Exercise article |
| kamar dard symptoms | `/blog/kamar-dard-kab-serious-hota-hai` | 197 | 0 | 7.1 | Symptoms/red-flags article |
| kamar dard | `/blog/kamar-dard-kab-serious-hota-hai` | 106 | 0 | 7.3 | Symptoms/causes article; monitor overlap |
| kamar dard ki waja | `/blog/kamar-dard-kab-serious-hota-hai` | 30 | 0 | 6.3 | Symptoms/causes article |
| gardan ki exercise | `/blog/best-exercises-for-neck-pain` | 26 | 0 | 9.1 | Neck-exercise article |
| gardan exercise | `/blog/best-exercises-for-neck-pain` | 23 | 0 | 8.0 | Neck-exercise article |
| gardan ke dard ki exercise | `/blog/best-exercises-for-neck-pain` | 13 | 1 | 6.7 | Neck-exercise article |
| gardan ki nas dabne ka ilaj | `/blog/cervical-radiculopathy-treatment` | 5 | 1 | 4.2 | Cervical radiculopathy article |
| ghutno me bharipan kyu hota hai | `/blog/women-knee-pain-physiotherapy-multan` | 5 | 0 | 6.4 | Existing knee article |
| home physiotherapy services near me | `/home-visit` | 6 | 2 | 3.3 | Home-visit page |
| home visit physiotherapy | `/home-visit` | 15 | 0 | 28.0 | Supporting phrase on home-visit page |
| painfix clinic reviews | `/` | 51 | 0 | 10.2 | Reputation intent; address reviews through GBP, not keyword stuffing |

### Page-level opportunities (same period)

| Page | Clicks | Impressions | Avg. position | Priority |
|---|---:|---:|---:|---|
| `/blog/kamar-dard-kab-serious-hota-hai` | 11 | 2,142 | 5.9 | High |
| `/blog/best-exercises-for-lower-back-pain` | 22 | 3,061 | 7.6 | High |
| `/` | 50 | 1,466 | 8.1 | High |
| `/dr-zain-ul-abideen-pt-multan` | 7 | 621 | 8.1 | Protect clinician identity; no profile edits in this work |
| `/home-visit` | 9 | 297 | 7.9 | Medium |
| `/book-appointment` | 0 | 52 | 12.6 | Conversion page; keep intent separate |

GA4 landing-page sessions were low for some pages despite strong engagement percentages. Treat those engagement values cautiously; do not infer that organic traffic is converting into WhatsApp enquiries unless key-event tracking is verified.

## 2. Keyword clusters and URL ownership

### A. Local commercial discovery — homepage

**Owner:** `/`

Primary:
- physiotherapist in Multan
- physiotherapist Multan
- physiotherapy Multan
- physiotherapy in Multan
- best physiotherapist in Multan
- best physiotherapist Multan
- physiotherapy clinic in Multan
- best physiotherapy clinic in Multan
- physiotherapy centre in Multan
- physical therapist in Multan

Supporting:
- physiotherapist near me
- physiotherapy near me
- physiotherapy clinic near me
- physio clinic in Multan
- physiotherapy services in Multan
- physiotherapy clinic Shalimar Colony Multan
- physiotherapist appointment Multan
- physiotherapy fees in Multan
- physiotherapy charges per session Multan

**Rule:** Homepage owns broad local discovery. Do not optimise clinician profiles or booking pages to compete for the same generic head terms. Keep clinician profiles focused on each clinician's name, verified credentials, clinical scope and availability.

### B. Home physiotherapy and home visits

**Primary broad local service owner:** `/`  
**Booking / coverage / fee owner:** `/home-visit`

- home physiotherapy in Multan — homepage broad service section
- home physiotherapy Multan — homepage broad service section
- home visit physiotherapy in Multan — `/home-visit`
- home physiotherapist in Multan — `/home-visit`
- physiotherapist at home in Multan — `/home-visit`
- home physiotherapy services near me — `/home-visit`
- home service physiotherapist near me — `/home-visit`
- home physiotherapy for elderly patients — `/home-visit`
- home physiotherapy after surgery — `/home-visit`
- stroke physiotherapy at home — `/home-visit`
- physiotherapy for reduced mobility at home — `/home-visit`
- home visit physiotherapy charges Multan — `/home-visit`

Do not change the current H1 or canonical. The page already targets home physiotherapy in Multan; supporting copy and FAQ should cover home-visit booking language naturally.

### C. Back pain and lumbar symptoms

**Treatment intent:** `/conditions/back-pain` (includes the retired `/blog/back-pain-treatment-in-multan` via 301)  
**Exercise intent:** `/blog/best-exercises-for-lower-back-pain`  
**Symptoms, causes and red flags:** `/blog/kamar-dard-kab-serious-hota-hai`  
**Clinic-selection intent:** `/blog/low-back-pain-physio-clinic-multan-options` (how to evaluate assessment quality, communication, safety, fees and treatment planning; not a second treatment landing page)  
**Disc-specific intent:** `/conditions/slipped-disc`  
**Sciatica intent:** `/conditions/sciatica`

- back pain treatment in Multan — `/conditions/back-pain`
- lower back pain physiotherapy — `/conditions/back-pain`
- kamar dard ka ilaj — `/conditions/back-pain`
- kamar dard ki physiotherapy — `/conditions/back-pain`
- kamar dard symptoms — symptoms article
- kamar dard ki wajah / kamar dard ki waja — symptoms article
- kamar dard kab serious hota hai — symptoms article
- kamar dard ki exercise — exercise article
- kamar dard exercise — exercise article
- kamar exercise — exercise article
- lower back pain exercises — exercise article
- safe kamar dard exercises — `/blog/safe-kamar-dard-exercises`
- slipped disc treatment in Multan — `/conditions/slipped-disc`
- disc bulge physiotherapy — `/conditions/slipped-disc`
- sciatica treatment in Multan — `/conditions/sciatica`
- sciatica physiotherapy — `/conditions/sciatica`

**Consolidation:** `/blog/back-pain-treatment-in-multan` duplicated the condition page's local treatment intent and overlapping assessment/treatment content. Its useful home-visit information is retained in the condition-page FAQ; the old blog URL permanently redirects to `/conditions/back-pain`. Do not recreate a second local back-pain treatment article.

The older `/blog/causes-of-back-pain` article also duplicated the causes intent already covered by the medically reviewed symptoms/red-flags guide. It had no Pakistan-filtered impressions in the latest 30-day page report. Its useful, clinically supportable points are already covered in the current guide; the old URL permanently redirects to `/blog/kamar-dard-kab-serious-hota-hai`.

**Anti-cannibalisation rule:** the exercise article answers how to move/exercise; the symptoms article answers causes, symptom patterns and red flags; the condition page explains assessment and treatment; the clinic-selection article helps patients evaluate a provider. Keep links between them contextual and descriptive, and do not retarget the clinic-selection article to generic treatment queries.

### D. Neck pain and cervical nerve symptoms

**Treatment intent:** `/conditions/neck-pain`  
**Exercise intent:** `/blog/best-exercises-for-neck-pain`  
**Cervical nerve-root intent:** `/conditions/cervical-radiculopathy` and `/blog/cervical-radiculopathy-treatment`

- neck pain treatment in Multan
- cervical pain physiotherapy
- gardan dard ka ilaj
- gardan dard
- gardan ki exercise
- gardan dard ki exercise
- gardan ke dard ki exercise
- neck pain exercises
- gardan ki nas dabne ka ilaj
- cervical radiculopathy treatment
- cervical nerve pain physiotherapy

Keep exercise searches with the existing neck exercise article; do not redirect them to the condition page.

### E. Knee pain and arthritis

**Treatment intent:** `/conditions/knee-pain`  
**Arthritis intent:** `/conditions/osteoarthritis`  
**Informational intent:** `/blog/women-knee-pain-physiotherapy-multan`

- knee pain treatment in Multan
- knee pain physiotherapy Multan
- ghutno ke dard ka ilaj
- ghutno mein dard
- ghutno mein bharipan kyun hota hai
- knee stiffness treatment
- knee arthritis physiotherapy
- osteoarthritis treatment in Multan
- knee pain while walking
- knee pain exercises

### F. Shoulder pain

**Treatment intent:** `/conditions/shoulder-pain`  
**Frozen shoulder intent:** `/conditions/frozen-shoulder`  
**Rotator cuff education:** `/blog/rotator-cuff-rehabilitation`

- shoulder pain treatment in Multan
- shoulder pain physiotherapy Multan
- kandhay ke dard ka ilaj
- frozen shoulder treatment in Multan
- frozen shoulder physiotherapy
- kandha jam hone ka ilaj
- rotator cuff rehabilitation
- shoulder stiffness physiotherapy

Do not merge all shoulder pain into frozen shoulder; retain separate clinical intent.

### G. Neurological rehabilitation

**Stroke service:** `/services/stroke-rehabilitation`  
**Stroke condition education:** `/conditions/stroke-rehabilitation`  
**Related education:** `/blog/stroke-rehabilitation-guide`

- stroke rehabilitation in Multan
- stroke physiotherapy Multan
- neuro physiotherapy Multan
- paralysis physiotherapy Multan
- falij ki physiotherapy
- stroke rehabilitation at home
- physiotherapy for walking difficulty after stroke
- balance and gait rehabilitation after stroke

### H. Rehabilitation services

Use existing service routes; do not create duplicate landing pages.

| Service cluster | Owner |
|---|---|
| manual therapy in Multan | `/services/manual-therapy` |
| exercise therapy in Multan | `/services/exercise-therapy` |
| sports rehabilitation in Multan | `/services/sports-rehabilitation` |
| post-surgical rehabilitation in Multan | `/services/post-surgical-rehabilitation` |
| stroke rehabilitation in Multan | `/services/stroke-rehabilitation` |
| pain management in Multan | `/services/pain-management` |
| home physiotherapy in Multan | Homepage broad service; `/home-visit` for booking |
| electrotherapy in Multan | `/services/electrotherapy` |

Supporting phrases:
- sports injury physiotherapy Multan
- post-operative physiotherapy Multan
- rehabilitation after knee replacement
- manual therapy for neck and back pain
- therapeutic exercise programme
- pain management physiotherapy
- balance training physiotherapy

### I. Online consultation

**Owner:** Existing online/video consultation booking flow. Verify the actual canonical route before creating or assigning any new URL.

Candidate phrases (not yet validated by Multan/Pakistan search-volume data):
- online physiotherapy consultation Pakistan
- online physiotherapist Pakistan
- physiotherapy video consultation
- online back pain physiotherapy consultation
- video consultation with physiotherapist

### J. Clinician identity and reputation

- Dr Zain Ul Abideen / Dr Zain Ul Abideen PT → existing Dr Zain profile
- Dr Jalal Ud Din → existing Dr Jalal profile
- Dr Fatima Iqbal / female physiotherapist in Multan → Dr Fatima profile only where accurate
- clinician-specific name searches → each relevant clinician profile
- PainFix clinic reviews → Google Business Profile/review acquisition and reputation management, not repetitive website copy

**Protection:** This keyword-cluster work does not change the user's personal profile, University of Sargodha details, AHPC wording, or any clinician credentials.

## 3. Current implementation from this map

- Homepage: PR #240 added a factual location/hours FAQ; merged to main.
- Lower-back exercise article: SEO title now includes the exact high-impression phrase “Kamar Dard Ki Exercise”; meta description names the actual six-movement content.
- Back-pain symptoms article: snippet now includes “Kamar Dard Symptoms” and “Wajah”; a clinically cautious FAQ answers “Kamar dard ki wajah kya ho sakti hai?”
- Home-visit page: meta description now includes “Home visit physiotherapy in Multan” while retaining fee and area coverage.
- Existing condition and service pages already have dedicated Multan-oriented metadata; preserve their URL, canonical and H1 unless new query-level evidence justifies a specific change.
- No new URLs, redirects, profile changes, or changes to the December 1–2 work.

## 4. Priority order for subsequent work

1. Review Search Console again after recrawl to measure snippet changes on the two back-pain articles and home-visit page.
2. Improve contextual links from symptom/exercise blogs to the matching condition and service pages; preserve the informational pages' own intent.
3. Improve the homepage's local commercial relevance only where copy can be made more useful; do not change the established title/H1/canonical without a controlled reason.
4. Audit the booking route's search snippet separately from the homepage; keep booking intent distinct.
5. Address Google Business Profile completeness, review acquisition and consistent external citations separately from on-page keyword changes.
6. Only create a new page if a distinct service is genuinely offered and the current route set cannot satisfy that intent.

## 5. Measurement and safeguards

- Compare the same Search Console date windows, country and search type; allow for the normal reporting delay.
- Track query clicks, impressions, CTR, average position and the landing page receiving each query.
- Do not treat average position as a fixed rank or infer exact local-pack rank from Search Console.
- Do not interpret unconfigured AI visibility or rank trackers as zero visibility.
- Do not use paid keyword-metric credits without approval.
- No keyword stuffing, thin location pages, false service claims, guaranteed outcomes or unsupported credentials.
