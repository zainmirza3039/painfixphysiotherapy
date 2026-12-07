# AI Patient-Question Content Audit and Implementation

**Audit date:** 7 December 2026  
**Scope:** Five existing patient-intent clusters identified in the AI patient education guidelines.  
**Implementation principle:** Improve the current canonical URLs; do not create near-duplicate pages or change URL ownership.

## Executive findings

The site already had useful condition and exercise content, including practical lower-back exercise instructions and a back-pain red-flag article. The main weakness was not a lack of pages. It was uneven completeness and clinical precision in answers to the questions patients are likely to ask conversational AI systems.

The audit found these recurring gaps:

1. **Triage was uneven across conditions.** The back-pain warning-sign article was comparatively detailed, but condition pages did not consistently separate emergency symptoms from symptoms needing prompt review or routine assessment.
2. **Several statements were too absolute.** Examples included implying posture is the main cause of neck pain, suggesting most cases improve within a few sessions, or implying physiotherapy reliably prevents recurrence.
3. **Diagnosis language needed qualification.** Pain with stairs or squatting does not establish a meniscal tear; a disc bulge on imaging does not by itself explain symptoms; sciatica is a symptom pattern with multiple possible causes.
4. **Patient questions were under-answered.** Existing FAQs did not consistently explain when imaging is useful, whether exercise is safe, when surgery may be considered, or what symptoms should change the next step.
5. **Recovery claims needed individualisation.** Fixed timeframes and implied guarantees were replaced with factors that influence recovery and functional measures used to review progress.
6. **Local conversion information needed a safety boundary.** Clinic contact information is retained for routine assessment, while emergency warning signs explicitly direct patients to emergency medical care first.

These are qualitative editorial findings from the repository content. They are not claims about search volume or proof that any AI platform receives these exact questions most often.

## Page-by-page audit

| Existing URL / content owner | Core patient questions | Main gaps found | Implementation |
|---|---|---|---|
| `/blog/best-exercises-for-lower-back-pain` | Which exercises are safe? Which is best? How many reps? How often? When should I stop? | Practical dosage was present, but FAQ coverage could better distinguish a universal routine from individually selected exercise and explain symptom response. | Reworked the quick answer and FAQs; clarified no universal best exercise, gradual dosing, next-day response, neurological stop signals and emergency symptoms. Preserved the existing exercise content and URL. |
| `/blog/kamar-dard-kab-serious-hota-hai` | Is this serious? Is it a slipped disc? When do I need a doctor or MRI? | Existing red flags were useful, but the next step was not separated clearly enough into emergency, prompt medical review and routine assessment. | Reorganised the article around those decision levels; expanded cauda-equina warning language, risk modifiers, imaging caveat and emergency-vs-clinic contact guidance. |
| `/conditions/sciatica` | What is sciatica? What treatment works? Is surgery necessary? Should I stretch? When is it urgent? | Existing treatment summary was brief; FAQs overgeneralised spontaneous resolution and did not clearly address progressive weakness or foot drop. | Added specific emergency and prompt-review criteria, qualified recovery language and FAQs on causes, non-surgical care, nerve mobility and foot drop. |
| `/conditions/neck-pain` and `/blog/best-exercises-for-neck-pain` | Can a cervical disc bulge be treated? What exercises help? Is posture the cause? What do arm symptoms mean? | Condition copy over-attributed symptoms to posture and implied rapid recovery. Exercise article had generic stretches, overconfident cause statements and limited neurological triage. | Reframed neck pain as multifactorial; added cervical disc and radicular symptom FAQs; replaced generic stretching instructions with conservative movement/control drills and clearer stop/referral guidance. |
| `/conditions/knee-pain` and `/conditions/osteoarthritis` | Why does my knee hurt on stairs? Can physio help a meniscus tear? Is exercise safe for OA? Will I need surgery? | FAQs were too broad and risked implying exercise is always safe or that symptoms identify a specific tissue. Acute hot swollen knee and traumatic inability to bear weight needed clearer triage. | Added differential-aware answers, meniscus and stair-pain FAQs, OA exercise guidance, realistic surgery language and urgent knee warning signs. |

## URL and search-intent decisions

- Preserve `/blog/best-exercises-for-lower-back-pain` as the exercise-instruction destination.
- Preserve `/blog/kamar-dard-kab-serious-hota-hai` as the symptom and triage destination.
- Keep condition-treatment intent on the existing `/conditions/*` pages.
- Keep the neck-exercise article separate from the neck-pain treatment page.
- Keep knee pain and osteoarthritis content distinct where the user intent differs; cross-link rather than merge or redirect.
- No new URL, redirect, schema type or keyword target was introduced in this implementation.

## Clinical editorial rules applied

- Do not diagnose from a single symptom, posture observation or imaging phrase.
- Distinguish emergency warning signs from symptoms requiring prompt medical review and non-urgent assessment.
- Avoid guarantees, fixed recovery timelines and claims that physiotherapy cures structural changes.
- Explain that exercise selection and dosage depend on presentation, irritability, capacity and response.
- Present manual therapy as a selected adjunct where appropriate, not a guaranteed standalone cure.
- Make contact details a route to routine assessment, never a substitute for emergency care.
- Keep patient-facing answers direct and suitable for extraction as concise answer passages, while preserving the longer clinical context.

## Files changed

- `src/data/blog.ts`
- `src/data/conditions.ts`
- `tests/local-seo-intent.test.mjs`

## Validation still required

Run the repository test suite, typecheck, lint and production build. Review the rendered pages and their mobile layouts before merging. The content update itself does not guarantee rankings, AI citations, patient outcomes or conversion growth.
