export interface ClinicalSourceReference {
  title: string;
  url: string;
  relevance: string;
}

const NICE_NG59: ClinicalSourceReference = {
  title: "NICE: Low back pain and sciatica in over-16s",
  url: "https://www.nice.org.uk/guidance/ng59/chapter/Recommendations",
  relevance:
    "Guidance on assessment, staying active, individualized exercise, imaging decisions and using manual therapy only within a package that includes exercise.",
};

const WHO_LBP_FACT_SHEET: ClinicalSourceReference = {
  title: "WHO: Low back pain fact sheet",
  url: "https://www.who.int/news-room/fact-sheets/detail/low-back-pain",
  relevance:
    "Overview of low-back-pain symptoms, referred leg pain and nerve-related symptoms such as tingling, numbness and weakness.",
};

const NHS_SCIATICA: ClinicalSourceReference = {
  title: "NHS: Sciatica",
  url: "https://www.nhs.uk/conditions/sciatica/",
  relevance:
    "Patient guidance on the typical buttock-and-leg symptom pattern of sciatica and symptoms that warrant urgent assessment.",
};

const NHS_SLIPPED_DISC: ClinicalSourceReference = {
  title: "NHS: Slipped disc",
  url: "https://www.nhs.uk/conditions/slipped-disc/",
  relevance:
    "Explains disc herniation, possible nerve symptoms and why not every disc change causes symptoms.",
};

const WHO_CHRONIC_LBP_GUIDELINE: ClinicalSourceReference = {
  title: "WHO: Guideline for non-surgical management of chronic primary low back pain",
  url: "https://www.who.int/publications/i/item/9789240081789",
  relevance:
    "Guideline covering person-centred non-surgical care, including structured exercise programmes for adults with chronic primary low back pain.",
};

const APTA_LBP_CPG: ClinicalSourceReference = {
  title: "Academy of Orthopaedic Physical Therapy: Low back pain clinical practice guideline",
  url: "https://www.orthopt.org/content/s/interventions-for-the-management-of-acute-and-chronic-low-back-pain-revision-2021",
  relevance:
    "Physical therapy clinical practice guideline summarizing exercise and other interventions for acute and chronic low back pain.",
};

const byArticle: Record<string, ClinicalSourceReference[]> = {
  "kamar-dard-kab-serious-hota-hai": [NICE_NG59, WHO_LBP_FACT_SHEET, NHS_SLIPPED_DISC],
  "best-exercises-for-lower-back-pain": [NICE_NG59, WHO_CHRONIC_LBP_GUIDELINE, APTA_LBP_CPG],
  "kamar-dard-vs-sciatica-slipped-disc-nishaniyan": [
    WHO_LBP_FACT_SHEET,
    NHS_SCIATICA,
    NHS_SLIPPED_DISC,
  ],
};

export function getClinicalSourcesForArticle(slug: string): ClinicalSourceReference[] {
  return byArticle[slug] ?? [];
}
