export type ClinicServiceLink =
  | { label: string; description: string; kind: "service"; slug: string }
  | { label: string; description: string; kind: "condition"; slug: string }
  | { label: string; description: string; kind: "static"; to: "/" | "/home-visit" };

/**
 * Direct landing-page destinations for the 15 services and treatment categories
 * shown on PainFix's Google Business Profile. Keep this list aligned with the
 * live GBP service names; reuse established URLs rather than creating aliases.
 */
export const clinicServiceLinks: ClinicServiceLink[] = [
  {
    label: "Home Physiotherapy",
    description: "Physiotherapy visits for patients who need care at home.",
    kind: "static",
    to: "/home-visit",
  },
  {
    label: "Physical Therapy",
    description: "Explore PainFix's clinic-based physiotherapy and rehabilitation options.",
    kind: "static",
    to: "/",
  },
  {
    label: "Manual Therapy",
    description: "Hands-on care for selected joint, muscle and movement problems.",
    kind: "service",
    slug: "manual-therapy",
  },
  {
    label: "Dry Needling",
    description: "An adjunct option for selected myofascial pain presentations.",
    kind: "service",
    slug: "dry-needling",
  },
  {
    label: "Electrotherapy",
    description: "Assessment-led use of TENS and other electrotherapy modalities.",
    kind: "service",
    slug: "electrotherapy",
  },
  {
    label: "Acupuncture",
    description: "Information about acupuncture as an adjunct for selected presentations.",
    kind: "service",
    slug: "acupuncture",
  },
  {
    label: "Hijama",
    description: "Cupping therapy information, suitability and appointment details.",
    kind: "service",
    slug: "hijama-cupping-therapy",
  },
  {
    label: "Back Pain Treatment",
    description: "Assessment and rehabilitation for back pain and kamar dard.",
    kind: "condition",
    slug: "back-pain",
  },
  {
    label: "Sciatica Nerve Pain Treatment",
    description: "Assessment of radiating leg pain, nerve symptoms and function.",
    kind: "condition",
    slug: "sciatica",
  },
  {
    label: "Cervical Radiculopathy Treatment",
    description: "Assessment of neck-related arm pain, numbness and weakness.",
    kind: "condition",
    slug: "cervical-radiculopathy",
  },
  {
    label: "Knee Osteoarthritis Physiotherapy",
    description: "Knee osteoarthritis care focused on strength, mobility and daily function.",
    kind: "condition",
    slug: "osteoarthritis",
  },
  {
    label: "Sports Injury Rehabilitation",
    description: "Progressive rehabilitation and return-to-sport planning.",
    kind: "service",
    slug: "sports-rehabilitation",
  },
  {
    label: "Stroke Patient Recovery",
    description: "Task-specific neurological rehabilitation after stroke.",
    kind: "service",
    slug: "stroke-rehabilitation",
  },
  {
    label: "Post Surgical Rehabilitation",
    description: "Rehabilitation guided by the procedure and surgeon's precautions.",
    kind: "service",
    slug: "post-surgical-rehabilitation",
  },
  {
    label: "Vertigo Management",
    description: "Assessment and vestibular rehabilitation for dizziness and balance problems.",
    kind: "condition",
    slug: "balance-disorders",
  },
];
