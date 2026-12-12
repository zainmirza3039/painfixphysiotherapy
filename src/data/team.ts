import drZainImg from "@/assets/dr-zain.webp";
import drJalalImg from "@/assets/dr-jalal.webp";

export interface TeamMember {
  name: string;
  /** Full professional name including the "PT" suffix (SEO / entity recognition). */
  fullName: string;
  role: string;
  /** Short professional title used on cards, e.g. "Physiotherapist in Multan | DPT". */
  title: string;
  credentials: string;
  bio: string;
  /** SEO-friendly bio for the card (services in Multan, evidence-based rehab, conditions). */
  seoBio: string;
  specialties: string[];
  /** Condition / technique tags shown as chips on the card and profile page. */
  tags: string[];
  initials: string;
  /** URL slug for the dedicated doctor profile page. */
  slug: string;
  photo: string | null;
  /** Managed service mode; legacy static profiles remain clinic-based. */
  serviceMode?: "clinic" | "online_only";
  city?: string;
  /** Display phone number for this clinician. */
  phoneDisplay: string;
  /** Digits-only international number used for wa.me WhatsApp links. */
  whatsapp: string;
  /** Years of professional experience when supplied by the managed profile. */
  yearsExperience?: number | null;
  /** Per-clinician hours are hidden unless explicitly enabled and populated. */
  consultationHoursEnabled?: boolean;
  consultationHours?: string[];
  /** Profile-page content. */
  profile: {
    metaTitle: string;
    metaDescription: string;
    intro: string[];
    qualifications: string[];
    expertise: string[];
    conditionsTreated: string[];
    approach: string[];
    experience?: string[];
    training?: string[];
    research?: string[];
  };
}

export const team: TeamMember[] = [
  {
    name: "Dr. Zain Ul Abideen",
    fullName: "Dr. Zain Ul Abideen PT",
    role: "Founder & Head Physiotherapist",
    title: "Physiotherapist in Multan | DPT",
    credentials: "DPT (Doctor of Physical Therapy)",
    bio: "Dr. Zain Ul Abideen PT is the Founder & Head Physiotherapist at PainFix Physiotherapy Clinic in Multan. His work centres on clinical assessment, individualized rehabilitation planning and helping patients restore movement and everyday function.",
    seoBio:
      "Dr. Zain Ul Abideen PT is an AHPC-licensed Doctor of Physical Therapy and Founder & Head Physiotherapist at PainFix Physiotherapy Clinic in Multan. His clinical focus includes musculoskeletal and orthopaedic rehabilitation, neurological rehabilitation, pain management and sports-related recovery.",
    specialties: [
      "Evidence-Based Physiotherapy",
      "Manual Therapy",
      "Sports Rehabilitation",
      "Musculoskeletal Rehabilitation",
      "Home Physiotherapy",
    ],
    tags: [
      "Back Pain",
      "Neck Pain",
      "Sciatica",
      "Sports Injuries",
      "Manual Therapy",
      "Rehabilitation",
    ],
    initials: "ZA",
    slug: "dr-zain-ul-abideen-pt-multan",
    photo: drZainImg,
    phoneDisplay: "0314-3039582",
    whatsapp: "923143039582",
    profile: {
      metaTitle: "Dr. Zain Ul Abideen PT | Physiotherapist in Multan",
      metaDescription:
        "Meet Dr. Zain Ul Abideen PT, AHPC-licensed DPT and Founder & Head Physiotherapist at PainFix Physiotherapy Clinic in Multan. Explore his clinical focus and assessment-led rehabilitation approach.",
      intro: [
        "Dr. Zain Ul Abideen PT is a Doctor of Physical Therapy (DPT), AHPC-licensed Clinical Physiotherapist and Founder & Head Physiotherapist at PainFix Physiotherapy Clinic in Multan. He leads clinical care with an emphasis on careful assessment, individualized treatment planning and functional rehabilitation.",
        "His clinical focus includes musculoskeletal and orthopaedic rehabilitation, neurological rehabilitation, pain management, manual therapy and sports-related recovery. Patients in Multan can discuss an individualized assessment and suitable rehabilitation options for back pain, neck pain, sciatica, injury or post-operative recovery.",
      ],
      qualifications: [
        "Doctor of Physical Therapy (DPT)",
        "Licensed by the Allied Health Professionals Council (AHPC)",
      ],
      expertise: [
        "Evidence-Based Physiotherapy",
        "Manual Therapy",
        "Sports Rehabilitation",
        "Musculoskeletal Rehabilitation",
        "Post-Surgical Rehabilitation",
        "Home Physiotherapy",
      ],
      conditionsTreated: [
        "Lower back pain & disc issues (Kamar dard)",
        "Neck pain & cervical problems (Gardan dard)",
        "Sciatica & nerve pain",
        "Sports injuries & muscle strains",
        "Frozen shoulder & joint stiffness",
        "Post-operative & fracture rehabilitation",
      ],
      approach: [
        "Assessment considers the patient's symptoms, relevant medical history, movement, strength, balance and functional limitations. Findings are used to develop an individualized rehabilitation plan based on the person's presentation and goals.",
        "Where clinically appropriate, care may combine manual therapy, progressive exercise, movement retraining, pain-management strategies and patient education. Treatment is adapted according to clinical response, with progress reviewed against meaningful functional goals.",
      ],
    },
  },
  {
    name: "Dr. Jalal Ud Din",
    fullName: "Dr. Jalal Ud Din PT",
    role: "Clinical Physiotherapist",
    title: "Physiotherapist in Multan | DPT",
    credentials: "DPT (Doctor of Physical Therapy)",
    bio: "Dr. Jalal Ud Din PT is a Clinical Physiotherapist at PainFix Physiotherapy Clinic in Multan. His clinical work focuses on individualized assessment and rehabilitation for neurological, orthopaedic and musculoskeletal presentations.",
    seoBio:
      "Dr. Jalal Ud Din PT is a DPT-qualified Clinical Physiotherapist at PainFix Physiotherapy Clinic in Multan. His clinical focus includes neurological and orthopaedic rehabilitation, exercise therapy and pain management, with individualized care guided by assessment and functional goals.",
    specialties: [
      "Exercise Therapy",
      "Neurological Rehabilitation",
      "Orthopaedic Rehabilitation",
      "Pain Management",
    ],
    tags: [
      "Back Pain",
      "Neck Pain",
      "Sciatica",
      "Neuro Rehab",
      "Orthopaedic Rehab",
      "Pain Management",
    ],
    initials: "JD",
    slug: "dr-jalal-ud-din-pt-multan",
    photo: drJalalImg,
    phoneDisplay: "0314-3039582",
    whatsapp: "923143039582",
    profile: {
      metaTitle: "Dr. Jalal Ud Din PT | Clinical Physiotherapist in Multan",
      metaDescription:
        "Meet Dr. Jalal Ud Din PT, a DPT-qualified Clinical Physiotherapist at PainFix in Multan, with a clinical focus on neurological, orthopaedic and musculoskeletal rehabilitation.",
      intro: [
        "Dr. Jalal Ud Din PT is a Doctor of Physical Therapy (DPT) and Clinical Physiotherapist at PainFix Physiotherapy Clinic in Multan. His clinical work focuses on assessment-led rehabilitation, exercise therapy and individualized care for neurological, orthopaedic and musculoskeletal conditions.",
        "His clinical focus areas include neurological rehabilitation, orthopaedic recovery, pain management and musculoskeletal rehabilitation. Treatment planning considers each patient's presentation, activity limitations and rehabilitation goals.",
      ],
      qualifications: [
        "Doctor of Physical Therapy (DPT)",
      ],
      expertise: [
        "Exercise Therapy",
        "Neurological Rehabilitation",
        "Orthopaedic Rehabilitation",
        "Pain Management",
        "Post-Injury Rehabilitation",
        "Musculoskeletal Rehabilitation",
      ],
      conditionsTreated: [
        "Lower back & neck pain (Kamar & gardan dard)",
        "Sciatica & nerve-related pain",
        "Stroke & neurological conditions",
        "Post-fracture & orthopaedic recovery",
        "Joint pain & arthritis",
        "Chronic pain management",
      ],
      approach: [
        "Care begins with an assessment of the patient's symptoms, relevant history, movement, strength, balance and functional limitations. The findings guide an individualized rehabilitation plan and help establish measurable goals.",
        "Depending on clinical needs, treatment may include exercise therapy, appropriate hands-on techniques, functional retraining and patient education. The programme is progressed or modified in response to the patient's tolerance, performance and goals.",
      ],
    },
  },
  {
    name: "Dr. Fatima Iqbal",
    fullName: "Dr. Fatima Iqbal PT",
    role: "Doctor of Physical Therapy (DPT)",
    title: "Physiotherapist in Multan | DPT",
    credentials: "DPT (Doctor of Physical Therapy)",
    bio: "Dr. Fatima Iqbal is a Doctor of Physical Therapy (DPT) at PainFix Physiotherapy Clinic in Multan. Contact the clinic to ask about appointments and discuss your physiotherapy needs.",
    seoBio:
      "Dr. Fatima Iqbal is a Doctor of Physical Therapy (DPT) at PainFix Physiotherapy Clinic in Multan. Contact the clinic to ask about appointments and discuss your physiotherapy needs.",
    specialties: [],
    tags: [],
    initials: "FI",
    slug: "dr-fatima-iqbal-dpt-multan",
    photo: null,
    phoneDisplay: "0314-3039582",
    whatsapp: "923143039582",
    profile: {
      metaTitle: "Dr. Fatima Iqbal DPT — Physiotherapist in Multan | PainFix",
      metaDescription:
        "Meet Dr. Fatima Iqbal, Doctor of Physical Therapy (DPT) at PainFix Physiotherapy Clinic in Multan. Contact the clinic to ask about appointments.",
      intro: [
        "Dr. Fatima Iqbal is a Doctor of Physical Therapy (DPT) at PainFix Physiotherapy Clinic in Multan. Contact the clinic to ask about appointments and discuss your physiotherapy needs.",
      ],
      qualifications: ["Doctor of Physical Therapy (DPT)"],
      expertise: [],
      conditionsTreated: [],
      approach: [
        "Care begins with an individual physiotherapy assessment and a plan discussed with you in light of your needs and goals.",
      ],
    },
  },
];

export const trustPoints = [
  {
    title: "Evidence-Based Treatment",
    description: "Care grounded in the latest physiotherapy research and proven techniques.",
  },
  {
    title: "Personalized Care Plans",
    description: "Every treatment plan is tailored to your body, condition and goals.",
  },
  {
    title: "Patient Education",
    description: "We help you understand your condition so you can recover with confidence.",
  },
  {
    title: "Modern Rehabilitation",
    description: "Up-to-date equipment and methods for effective, comfortable treatment.",
  },
  {
    title: "Home Visits Available",
    description: "Professional physiotherapy delivered in the comfort of your home.",
  },
  {
    title: "Experienced Physiotherapists",
    description: "Qualified, caring clinicians committed to your long-term recovery.",
  },
];

export const teamMap = Object.fromEntries(team.map((m) => [m.initials, m]));

export function getTeamMember(key: string): TeamMember | undefined {
  return teamMap[key];
}

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return team.find((m) => m.slug === slug);
}
