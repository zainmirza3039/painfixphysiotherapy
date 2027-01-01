# PainFix SEO Keyword-to-URL Ownership Plan

**Status:** Approved keyword ownership strategy; implementation is under review in PR #96  
**Prepared:** 11 November 2026  
**Source:** User-supplied SEMrush Keyword Magic exports and consolidated keyword list, plus Pakistan-filtered Google Search Console data (12 Oct–10 Nov 2026).

## 1. Rules

1. This is a keyword-to-URL map, not a keyword redirect plan. Google ranks pages for queries; keywords themselves cannot be redirected.
2. Assign one preferred URL to each coherent intent cluster. Use natural headings, copy, FAQs and internal links; do not repeat exact-match phrases unnaturally.
3. Keep informational articles when they satisfy a distinct informational intent. Link them to relevant condition/service pages. A blog may be consolidated only when its primary intent and substantive content duplicate a stronger canonical page, Search Console shows weak or overlapping URL ownership, useful unique information is preserved, and a permanent redirect plus internal-link updates are implemented.
4. Do not create, redirect, canonicalise, delete or noindex a URL solely on the basis of this document.
5. Keep unsupported/irrelevant SEMrush suggestions out of target copy (for example generic “Multan price list”, “Multan Pakistan”, and competitor brand “Multan Physiocare”).
6. Pakistan-wide SEMrush volumes are not Multan search volumes. Treat them as relative discovery estimates, not local demand.
7. Any new disease-specific landing page requires confirmation that PainFix actually provides that service and a separate content/clinical review.

## 2. Homepage ownership decision

**Preferred URL:** `/`  
**Primary keyword:** Physiotherapist in Multan  
**Secondary cluster:** Physiotherapy in Multan; physiotherapy clinic in Multan; best physiotherapist in Multan; physiotherapist Multan; best physiotherapy clinic in Multan; physiotherapy near me; physiotherapist near me; physical therapist in Multan; general physiotherapy treatment in Multan.

### GSC evidence (Pakistan filter; 12 Oct–10 Nov 2026)

| Query | URL | Impressions | Clicks | Avg. position |
|---|---|---:|---:|---:|
| physiotherapist in multan | / | 23 | 1 | 6.78 |
| physiotherapist multan | / | 27 | 0 | 6.70 |
| physiotherapy multan | / | 32 | 1 | 8.63 |
| physiotherapy in multan | / | 14 | 0 | 8.93 |
| best physiotherapist in multan | / | 7 | 0 | 11.00 |
| physiotherapist | /physiotherapist-in-multan | 25 | 0 | 9.36 |
| physiotherapy in multan | /physiotherapist-in-multan | 2 | 2 | 30.00 |

**Decision:** The homepage is the best-supported primary local-discovery URL based on this recent sample. Keep the primary wording “Physiotherapist in Multan”; use “Best Physiotherapist in Multan” and “Physiotherapy Clinic in Multan” as secondary variants, not competing H1s.

**Implementation decision:** All broad/local physiotherapy discovery terms belong to `/`. The `/physiotherapist-in-multan` and `/best-physiotherapist-in-multan` URLs are retired and return 404 without redirects, as requested. `/physiotherapy-in-multan` and `/physiotherapy-clinic-in-multan` retain their existing redirects to `/`. `/book-appointment` stays as the separate conversion workflow.

## 3. Proposed URL ownership map

| Intent / cluster | Preferred existing URL | Treatment |
|---|---|---|
| Local physiotherapist/clinic discovery in Multan | `/` | Homepage owns primary local discovery cluster |
| Home physiotherapy in Multan (primary head-term ownership) | `/` | Homepage owns the broad local service query; its home-physiotherapy section explains the service and links to the booking page |
| Home-visit booking, coverage, fees and request intent | `/home-visit` | Supporting conversion page; retain current title/H1 until page-level GSC data supports a change; use booking CTAs and detailed conversion content |
| Broad physiotherapy service and local discovery terms | `/` | Homepage owns broad Multan and near-me discovery variants; explain actual services/modalities and link to dedicated service/condition pages |
| Appointment scheduling | `/book-appointment` | Keep as conversion flow; do not force it to own local discovery |
| Back pain / lumbar pain | `/conditions/back-pain` | Nonspecific lumbar and back-pain treatment intent |
| Retired duplicate back-pain treatment blog | `/blog/back-pain-treatment-in-multan` → `/conditions/back-pain` | Consolidated because local treatment intent and core assessment/treatment content duplicated the condition page; useful home-visit information was retained and the old URL receives a 301 |
| Retired duplicate back-pain causes blog | `/blog/causes-of-back-pain` → `/blog/kamar-dard-kab-serious-hota-hai` | Consolidated because the current medically reviewed symptoms/red-flags guide already owns causes intent; old page had no impressions in the latest 30-day Pakistan-filtered page report |
| Slipped disc / disc bulge / herniated disc | `/conditions/slipped-disc` | Use the existing dedicated condition page; keep disc-specific content separate from general back-pain intent |
| Sciatica / radiating leg pain | `/conditions/sciatica` | Condition/treatment intent; link to exercise education |
| Neck pain / cervical pain | `/conditions/neck-pain` | Condition/treatment intent |
| Frozen shoulder | `/conditions/frozen-shoulder` | Condition/treatment intent; stage- and irritability-aware content |
| Knee pain / knee stiffness / arthritis | `/conditions/knee-pain` if route exists; otherwise current knee condition URL must be verified | Do not invent a slug |
| Stroke rehabilitation | `/services/stroke-rehabilitation` for service intent; existing stroke condition page for condition education | Preserve distinction between service and education |
| Bell's palsy / facial paralysis | Existing relevant article/service only after route audit | No dedicated URL assumed; do not misroute to generic stroke page |
| Nerve compression / radiculopathy / leg numbness | Sciatica, back-pain or neck-pain condition URL according to anatomical/clinical intent | Avoid one generic nerve-compression page for all regions |
| Exercise / symptoms / causes / self-management | Existing matching blog or condition section | Informational intent; link to treatment page |
| Home-visit booking and care for patients unable to travel | `/home-visit` | Booking/conversion intent and condition-specific visit details; homepage owns the broad local head term |

### Local pages requiring careful separation

- `/`: clinic identity, local discovery, clinicians, location, services and strong appointment/home-visit paths.
- `/physiotherapist-in-multan`: retired; returns 404 without redirect.
- `/physiotherapy-clinic-in-multan`: permanently redirects to `/`.
- `/physiotherapy-in-multan`: permanently redirects to `/`.
- `/`: primary destination for the broad query “Home Physiotherapy in Multan”; the homepage section should explain home care, suitability, Multan coverage subject to confirmation, and the request path.
- `/home-visit`: supporting booking/conversion page focused on requesting a visit, checking area coverage, fees, scheduling and the enquiry form. Preserve its existing title/H1 until query-level Search Console evidence supports a change; strengthen booking CTAs and conversion content in the meantime.

## 4. SEMrush volume-bearing terms supplied by the user

Volumes below are Pakistan database estimates as transcribed in the conversation. An asterisk marks uncertain OCR/transcription; validate in SEMrush before using in prioritisation.

| Keyword | Pakistan volume |
|---|---:|
| physiotherapy | 49,500 |
| backache physiotherapy | 22,200 |
| physiotherapy tennis elbow | 22,200* |
| disc bulging treatment physiotherapy | 18,100 |
| winged scapula physiotherapy | 9,000 |
| chest physiotherapy | 8,100 |
| sprained ankle physiotherapy treatment/exercise | 2,700* |
| frozen shoulder physiotherapy treatment | 594 |
| Bell's palsy physiotherapy treatment | 440 |
| physiotherapy treatment | 372 |
| stroke physiotherapy treatment | 335 |
| sciatica physiotherapy treatment | 260 |
| cervical radiculopathy physiotherapy treatment | 70 |
| tennis elbow physiotherapy treatment | 70 |
| back pain physiotherapy treatment at home | 30 |
| Bell's palsy physiotherapy treatment PDF | 30 |

Other volume figures previously transcribed but not sufficiently clear: herniated-disc physiotherapy and some ankle-related variations. Do not infer values.

## 5. Full keyword clusters and preferred destinations

### A. Homepage — local discovery

**Preferred URL:** `/`

- physiotherapist in Multan
- best physiotherapist in Multan
- physiotherapist Multan
- physiotherapy clinic in Multan
- best physiotherapy clinic in Multan
- physiotherapy near me
- physiotherapist near me
- physiotherapist nearby
- physical therapist in Multan
- physiotherapy services in Multan
- best physiotherapy services in Multan (general/local intent; if the query means home service, use home-visit page)
- best treatment for back pain near me (local treatment discovery; homepage may surface, then link to back-pain condition page)
- physiotherapy clinic near Shalimar Colony Multan
- physiotherapist near Bosan Road Multan
- physiotherapy clinic open today Multan (only if hours/status are accurate)
- physiotherapist appointment today Multan (booking CTA; query can land on homepage)
- physiotherapy fees in Multan
- best treatment for back pain near me
- physiotherapy charges per session Multan
- affordable physiotherapy treatment Multan
- physiotherapist in Multan (duplicate exact wording retained as one cluster)
- physiotherapy in Multan (homepage owns this broad local discovery query)

### B. Home physiotherapy / home visit

**Primary broad local query:** `/` — home physiotherapy Multan; home physiotherapy in Multan.

**Supporting booking and long-tail destination:** `/home-visit` — home-visit booking, coverage checks, fees and condition-specific visit enquiries. Keep this page useful for home-visit enquiries and conversion. Do not change its existing title/H1 until its query-level performance has been assessed against the homepage.

- home physiotherapy Multan — `/`
- home physiotherapy in Multan — `/`
- home physiotherapy Multan best — `/`
- physiotherapist at home in Multan — `/home-visit`
- home physiotherapy for back pain Multan — `/home-visit`
- home physiotherapy for stroke patients Multan — `/home-visit`
- home physiotherapy for elderly patients Multan — `/home-visit`
- physiotherapy for bedridden patients at home — `/home-visit`
- home physiotherapy after knee surgery Multan — `/home-visit`
- home physiotherapy after hip replacement — `/home-visit`
- physiotherapist for paralyzed patient at home — `/home-visit`
- female physiotherapist home visit Multan — `/home-visit`
- home visit physiotherapist charges Multan — `/home-visit`
- physiotherapy at home for severe back pain — `/home-visit`
- physiotherapy for patients who cannot walk — `/home-visit`
- home physiotherapy for frozen shoulder — `/home-visit`
- physiotherapist home service near me — `/home-visit`
- physiotherapy home visit in Multan — `/home-visit`
- home physiotherapy near me — `/`
- home physiotherapist near me — `/`
- home physiotherapy services near me — `/`
- home visit physiotherapy — `/home-visit`
- physiotherapy at home — `/home-visit`
- physiotherapy treatment at home — `/home-visit`
- back pain physiotherapy treatment at home — `/home-visit`
- home physiotherapy cost in Multan — `/home-visit`
- home physiotherapy available in Multan — `/home-visit`
- home visit physiotherapist — `/home-visit`
- physiotherapy at home in Multan — `/`

### C. Back pain / lumbar pain

**Preferred URL:** `/conditions/back-pain` for general back and lumbar pain. Use the existing `/conditions/slipped-disc` page for disc-specific treatment intent; do not combine the two clusters by default.

- back pain treatment Multan
- back pain treatment in Multan
- lower back pain doctor in Multan
- backache physiotherapy
- back pain physiotherapy treatment
- physiotherapy for chronic back pain
- manual therapy for back pain
- best physiotherapy treatment for back pain
- kamar dard ka ilaj Multan
- kamar dard ki physiotherapy Multan
- kamar dard ka doctor Multan
- kamar dard ka ilaj baghair operation
- kamar mein nas dabne ka ilaj
- lower back pain treatment
- back pain treatment
- back pain and leg numbness treatment (cross-link with sciatica/nerve symptoms as appropriate)
- lower back pain and leg numbness treatment (cross-link with sciatica)
- exercises for lower back pain by physiotherapist (informational blog should retain its own URL)
- kamar dard symptoms (existing symptom article)
- kamar dard ki exercise (existing exercise blog retains ownership)
- kamar dard exercise
- kamar dard ka ilaj exercise

### C2. Slipped disc / disc bulge / herniated disc

**Preferred URL:** `/conditions/slipped-disc`

- slipped disc treatment without surgery Multan
- slipped disc treatment Multan
- disc slip treatment Multan
- disc slip treatment in Pakistan
- herniated disc treatment in Pakistan
- disc bulge treatment in Pakistan
- disc slip treatment medicine (informational intent only; do not prescribe)
- disc slip doctor in Pakistan
- disc bulging treatment physiotherapy
- physiotherapy for bulging disc
- can physiotherapy treat slipped disc
- slip disc ka ilaj Multan

### D. Sciatica / radiating leg pain

**Preferred URL:** `/conditions/sciatica`

- sciatica treatment in Multan
- sciatica doctor in Multan
- sciatica treatment Pakistan
- sciatica pain treatment nearby
- sciatica treatment Multan
- sciatica pain treatment
- sciatica physiotherapy treatment
- can physiotherapy cure sciatica
- how many physiotherapy sessions for sciatica
- pair mein nas ka dard ka ilaj
- sciatica ka ilaj Multan
- pain radiating from lower back to foot
- leg pain and numbness treatment
- leg pain and numbness causes
- right leg pain and numbness treatment
- pain and numbness in left leg treatment
- why is my leg hurting and numb
- leg pain with numbness
- tang mein dard aur sunpan ka ilaj
- physiotherapy for nerve pain
- nerve compression treatment in leg (only if sciatica/radicular pattern is relevant)
- nerve compression treatment lower back (cross-link to back-pain page)

### E. Frozen shoulder / shoulder stiffness

**Preferred URL:** `/conditions/frozen-shoulder`

- frozen shoulder
- frozen shoulder treatment
- frozen shoulder treatment in Pakistan
- frozen shoulder treatment at home
- frozen shoulder treatment physiotherapy
- frozen shoulder treatment in Urdu
- frozen shoulder treatment medicine (answer clinically, do not imply prescribing)
- frozen shoulder treatment at home in Urdu
- frozen shoulder treatment exercises
- frozen shoulder treatment in Multan
- best treatment for frozen shoulder
- how to recover from frozen shoulder
- how long does frozen shoulder take to recover
- shoulder pain treatment in Multan (only where content addresses broader shoulder differential)
- physiotherapy for shoulder stiffness
- kandhay ke dard ka ilaj Multan
- kandha jam hone ka ilaj
- frozen shoulder ka ilaj Multan
- winged scapula physiotherapy (not frozen shoulder; route to relevant shoulder/scapular content if available)
- shoulder pain (not all shoulder pain is adhesive capsulitis)

### F. Knee pain / arthritis / stiffness

**Preferred URL:** existing knee condition URL must be verified before final mapping.

- knee pain treatment
- knee pain treatment in Pakistan
- knee pain treatment without surgery Multan
- knee pain causes
- knee pain injection
- knee pain injection price in Pakistan
- knee pain medicine
- knee pain exercises
- knee pain tablet
- knee pain treatment without surgery Multan
- knee arthritis treatment Multan
- physiotherapy treatment for knee stiffness
- ghutno ke dard ka ilaj Multan
- ghutne ki sakhti ka ilaj
- physiotherapy for knee pain
- women knee pain physiotherapy Multan (existing blog may retain gender-specific informational intent)

### G. Neck pain / cervical conditions

**Preferred URL:** `/conditions/neck-pain`

- neck pain treatment
- neck pain
- neck pain relief
- neck pain physiotherapy
- neck pain doctor near me
- neck pain reason
- neck pain tablet (informational response only; no prescribing)
- neck pain causes
- neck pain treatment in Multan
- cervical spondylosis treatment Multan
- physiotherapy for cervical radiculopathy
- cervical radiculopathy physiotherapy treatment
- gardan dard ka ilaj Multan
- gardan ki nas dabne ka ilaj
- physiotherapy for neck stiffness
- gardan ki exercise (existing neck exercise blog retains informational ownership)

### H. Nerve compression / radiculopathy / numbness

**Preferred URL:** assign by anatomical source: `/conditions/sciatica`, `/conditions/back-pain` or `/conditions/neck-pain`. No generic catch-all URL assumed.

- nerve compression treatment
- nerve compression treatment Multan
- nerve compression treatment at home
- nerve compression treatment in Ayurveda (exclude Ayurveda claims/services not offered)
- nerve compression treatment in Hindi (language modifier, not a separate page)
- nerve compression treatment physiotherapy
- nerve compression treatment medicine (informational only; no prescribing)
- nerve compression treatment in leg
- nerve compression treatment lower back
- leg pain and numbness treatment
- back pain and leg numbness treatment
- lower back pain and leg numbness treatment
- hand numbness physiotherapy
- bazu mein sunpan ka ilaj
- physiotherapy for nerve pain
- physiotherapy for cervical radiculopathy

### I. Stroke rehabilitation / paralysis

**Preferred service URL:** `/services/stroke-rehabilitation`; preserve the existing stroke condition page for educational/condition intent.

- stroke rehabilitation in Multan
- stroke physiotherapy treatment
- best physiotherapy for stroke patients
- physiotherapy after brain stroke
- paralysis treatment through physiotherapy Multan
- right side paralysis physiotherapy
- left side paralysis physiotherapy
- walking exercises after stroke (informational content)
- hand recovery exercises after stroke (informational content)
- physiotherapy for balance problems
- physiotherapy for walking difficulty
- physiotherapy for weak legs
- rehabilitation after spinal cord injury (only if service scope confirmed)
- faalij k liye physiotherapy
- falij ki physiotherapy
- falij k liye exercise
- falij ka treatment
- falij hand machine (do not imply machine is a treatment substitute)
- paralysis physiotherapy
- paralysis physiotherapy exercise
- paralysis physiotherapy near me
- paralysis physiotherapy machine
- paralysis physiotherapy treatment
- paralysis physiotherapy video (informational)
- paralysis physiotherapy equipment
- paralysis physiotherapy at home
- physiotherapy ka tarika
- physiotherapy
- physiotherapy for cerebral palsy Multan (only if service provision confirmed)
- physiotherapist for paralyzed patient at home (home-visit page is the conversion destination)

### J. Bell's palsy / facial paralysis

**Preferred URL:** no dedicated Bell's palsy condition URL confirmed in this audit. Keep relevant existing article if one exists; otherwise propose a dedicated clinically reviewed page only after confirming service and content scope.

- Bell's palsy treatment
- Bell's palsy treatment in Pakistan
- Bell's palsy treatment in Urdu
- Bell's palsy treatment duration
- Bell's palsy treatment physiotherapy
- Bell's palsy treatment dose (not a prescribing target)
- Bell's palsy treatment guidelines
- Bell's palsy treatment guidelines 2023 (outdated year modifier; update content to current evidence, do not target the year)
- Bell's palsy physiotherapy treatment
- facial paralysis physiotherapy Multan
- bell's palsy treatment through physiotherapy

### K. Other musculoskeletal conditions / services

**Destination:** relevant existing condition/service page only after route and service verification.

- cervical spondylosis treatment Multan → neck-pain page
- tennis elbow treatment in Multan → tennis-elbow condition/service URL if present; otherwise service content audit
- tennis elbow physiotherapy treatment
- physiotherapy tennis elbow
- heel pain treatment in Multan → verify plantar-fasciitis condition/service page
- plantar fasciitis treatment Multan → verify route/service
- ankle pain treatment Multan → verify route/service
- sprained ankle physiotherapy treatment/exercise → relevant injury page or educational blog
- muscle pain treatment in Multan → pain-management page
- joint pain physiotherapy Multan → pain-management / relevant joint condition
- hand numbness physiotherapy → source-specific nerve page
- tailbone pain treatment Multan → verify coccyx-related content/service
- tennis elbow treatment in Multan → verify dedicated condition/service route
- heel pain treatment in Multan → verify plantar-fasciitis condition/service route
- physiotherapy after fracture → post-surgical/orthopaedic rehab service, only if appropriate
- physiotherapy after ligament injury → sports-injuries service
- physiotherapy for poor posture → posture/ergonomic assessment service
- physiotherapy for muscle weakness → relevant rehabilitation assessment/service
- chest physiotherapy → verify actual service provision before targeting
- winged scapula physiotherapy → verify dedicated shoulder/scapular content
- fibromyalgia treatment → do not target as a service unless PainFix has relevant expertise and page content
- manual therapy → `/services/manual-therapy` if route exists
- shockwave therapy, acupuncture, prolotherapy, needle therapy → exclude from target map unless PainFix confirms these services are offered; incidental GSC impressions do not establish service provision

### L. Informational / blog intent

**Keep relevant existing blog URLs.** These queries should not be forced onto transactional condition pages.

- can physiotherapy cure sciatica → sciatica article or condition FAQ
- can physiotherapy treat slipped disc → back-pain/disc educational content
- how to recover from frozen shoulder → frozen shoulder educational content
- exercises for lower back pain by physiotherapist → existing `/blog/best-exercises-for-lower-back-pain`
- how many physiotherapy sessions for sciatica → sciatica FAQ/article
- how long does frozen shoulder take to recover → frozen shoulder FAQ/article
- walking exercises after stroke → stroke education article
- hand recovery exercises after stroke → stroke education article
- physiotherapy for cervical radiculopathy → neck condition page/educational article
- physiotherapy for bulging disc → back-pain condition page
- physiotherapy for muscle weakness → relevant rehab/service education
- physiotherapy for balance problems → neuro-rehab education/service
- physiotherapy for walking difficulty → neuro-rehab education/service
- physiotherapy for weak legs → source-specific assessment/education
- gardan ki exercise → existing `/blog/best-exercises-for-neck-pain`
- kamar dard ki exercise → existing `/blog/best-exercises-for-lower-back-pain`
- kamar dard symptoms / kamar dard ki waja → existing `/blog/kamar-dard-kab-serious-hota-hai`
- safe kamar dard exercises → existing `/blog/safe-kamar-dard-exercises`
- exercises for knee pain → educational knee article if present; otherwise condition-page section, not a fabricated URL

### M. Roman Urdu local symptom searches

Map each phrase to the relevant clinical cluster above; use Roman Urdu naturally in selected FAQs where it improves usefulness. Do not create duplicate Roman Urdu pages.

- kamar dard ka ilaj Multan
- kamar dard ki physiotherapy Multan
- kamar dard ka doctor Multan
- kamar dard ka ilaj baghair operation
- kamar mein nas dabne ka ilaj
- tang mein dard aur sunpan ka ilaj
- gardan dard ka ilaj Multan
- gardan ki nas dabne ka ilaj
- kandhay ke dard ka ilaj Multan
- kandha jam hone ka ilaj
- frozen shoulder ka ilaj Multan
- ghutno ke dard ka ilaj Multan
- ghutne ki sakhti ka ilaj
- aeri ke dard ka ilaj Multan
- pair mein nas ka dard ka ilaj
- bazu mein sunpan ka ilaj
- pathon ke dard ka ilaj
- sciatica ka ilaj Multan
- joron ke dard ki physiotherapy Multan

## 6. Excluded / non-target suggestions

These are not useful primary SEO targets for PainFix as supplied:

- multan price
- multan price list
- multan price in Pakistan
- multan Pakistan
- multan
- multan reviews (unless a review/reputation page is intentionally created; generally not a clinic service keyword)
- Multan Physiocare and Rehabilitation Center (competitor brand; do not insert into PainFix page copy)
- nerve compression treatment in Ayurveda (unless service genuinely offered; do not claim it)
- Hindi language modifiers if the website does not provide Hindi content
- medication/tablet/dose/injection price queries as transactional targets; can be answered cautiously only where clinically appropriate and without prescribing or implying injections/medicines are offered.

## 7. Existing GSC query ownership signals to protect

Recent Pakistan-filtered GSC data shows:
- `kamar dard ki exercise` → `/blog/best-exercises-for-lower-back-pain` (126 impressions, avg position 9.29 in the 30-day sample)
- `kamar dard exercise` → same blog (19 impressions, avg position 7.89)
- `kamar dard ki waja` and `kamar dard symptoms` → `/blog/kamar-dard-kab-serious-hota-hai`
- `gardan ki exercise` variations → `/blog/best-exercises-for-neck-pain`
- home-visit terms → `/home-visit`
- homepage local physiotherapist queries → `/`

Do not change ownership of these proven informational queries without new evidence.

## 8. Implementation sequence

1. Make the homepage the sole destination for broad/local physiotherapy discovery keywords.
2. Retire `/physiotherapist-in-multan` and `/best-physiotherapist-in-multan` with 404 responses; retain redirects for the other legacy aliases unless separately approved.
3. Keep `/home-visit` as the supporting home-visit information and conversion page; the homepage owns the broad “Home Physiotherapy in Multan” query. Preserve the existing `/services/home-physiotherapy` redirect to `/home-visit`.
4. Keep `/book-appointment` as the booking workflow.
5. Keep dedicated condition pages, treatment modality pages and informational blogs for their distinct intent.
6. Keep actual treatment modalities (manual therapy, exercise therapy, electrotherapy and rehabilitation where provided) visible on the homepage and their dedicated service pages. Do not remove truthful service claims as part of URL consolidation.
7. Update internal links and sitemap so redirected URLs are not advertised as canonical destinations.
8. Verify redirect behavior, run tests, lint, typecheck and production build, and inspect preview before production release.

**Condition pages, modality pages and informational exercise/symptom blogs are not included in these redirects.**


## 6. Local clinic FAQ expansion — 17 December 2026

- Added one factual homepage FAQ: “Where is PainFix Physiotherapy Clinic located in Multan?”
- The answer uses the existing verified clinic address and published opening hours, and tells patients to confirm availability before visiting.
- This supports the secondary local-intent cluster “physiotherapy clinic in Multan” without changing the homepage title, H1, canonical, URL, schema, redirects, or clinician profiles.
- The homepage remains the owner of broad local clinic discovery. Condition-specific and home-visit queries remain assigned to their existing pages.
- No new landing page was created. No keyword was inserted repetitively. The FAQ is included in the existing visible FAQ and FAQ JSON-LD source because both use `homeFaqs`.
- Regression test: `tests/homepage-physiotherapist-intent.test.mjs` checks the local FAQ wording, address, and hours.
- Release gate: CI, lint, typecheck, production build, and preview QA must pass before merge/deployment.


## 9. Acupuncture and dry-needling service ownership — 22 December 2026

PainFix has confirmed that both acupuncture and dry needling are actively offered services. Their dedicated service-intent destinations are:
- Acupuncture in Multan → `/services/acupuncture`
- Dry needling in Multan → `/services/dry-needling`

These are modality/service pages, not new generic city landing pages. Keep condition pages as the owners of diagnosis-specific intent and link contextually to the relevant modality pages where clinically appropriate. Do not claim either modality cures a condition or guarantees an outcome. Page copy must explain evidence limitations, informed consent, screening and risks. Existing URLs, canonical ownership and opening hours remain unchanged.
