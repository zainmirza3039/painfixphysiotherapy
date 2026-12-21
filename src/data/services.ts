import {
  Hand,
  Dumbbell,
  Zap,
  Trophy,
  Home,
  ShieldPlus,
  Brain,
  Activity,
  PersonStanding,
  CircleDot,
  Syringe,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  tagline: string;
  metaTitle: string;
  metaDescription: string;
  overview: string[];
  /** Optional label override for the "Conditions Treated" panel (e.g. "Indications"). */
  conditionsLabel?: string;
  conditionsTreated: string[];
  benefits: string[];
  /** Optional evidence / current clinical understanding section. */
  evidence?: string[];
  /** Optional safety section listing when the therapy should be avoided. */
  contraindications?: string[];
  process: ProcessStep[];
  equipment?: string[];
  faqs: Faq[];
  related: string[];
}

export const services: Service[] = [
  {
    slug: "manual-therapy",
    title: "Manual Therapy",
    shortTitle: "Manual Therapy",
    icon: Hand,
    tagline: "Hands-on techniques to restore movement and relieve pain",
    metaTitle: "Manual Therapy in Multan | Hands-On Physiotherapy — PainFix",
    metaDescription:
      "Manual therapy in Multan for joint stiffness, restricted movement and pain. Care may include joint mobilisation and soft-tissue techniques at PainFix.",
    overview: [
      "Manual therapy is a specialised, hands-on approach to assessing and treating pain and stiffness in the muscles, joints and soft tissues. Our physiotherapists use skilled techniques to reduce pain, improve range of motion and restore natural movement.",
      "Every session begins with a detailed assessment so treatment is precisely targeted to the source of your problem — not just the symptoms. Manual therapy is often combined with exercise and education for lasting results.",
    ],
    conditionsTreated: [
      "Neck and back pain",
      "Frozen shoulder",
      "Joint stiffness",
      "Muscle tension and spasm",
      "Sciatica",
      "Headaches of cervical origin",
    ],
    benefits: [
      "Immediate reduction in pain and stiffness",
      "Improved joint mobility and flexibility",
      "Better posture and movement patterns",
      "Faster recovery from injury",
      "Drug-free, non-invasive pain relief",
    ],
    process: [
      {
        title: "Assessment",
        description:
          "A thorough evaluation of posture, movement and the affected joints or tissues.",
      },
      {
        title: "Hands-On Treatment",
        description: "Targeted mobilization, manipulation and soft-tissue techniques.",
      },
      {
        title: "Home Guidance",
        description: "Simple self-care and mobility advice to maintain your progress.",
      },
      {
        title: "Review",
        description: "We track your response and adjust the plan for continued improvement.",
      },
    ],
    equipment: ["Treatment couches", "Mobilization wedges & belts", "Massage and myofascial tools"],
    faqs: [
      {
        q: "Is manual therapy painful?",
        a: "Techniques are gentle and adjusted to your comfort. Mild soreness afterwards is normal and settles quickly.",
      },
      {
        q: "How many sessions will I need?",
        a: "Most patients notice improvement within 3–6 sessions, though this depends on your condition and goals.",
      },
      {
        q: "Can it be combined with exercise?",
        a: "Yes — manual therapy works best alongside a personalized exercise programme for long-term results.",
      },
    ],
    related: ["exercise-therapy", "pain-management", "post-surgical-rehabilitation"],
  },
  {
    slug: "exercise-therapy",
    title: "Exercise Therapy",
    shortTitle: "Exercise Therapy",
    icon: Dumbbell,
    tagline: "Personalized exercise programmes that rebuild strength and function",
    metaTitle: "Exercise Therapy in Multan | PainFix",
    metaDescription:
      "Personalized exercise therapy in Multan to rebuild strength, mobility and endurance. Evidence-based rehabilitation programmes at PainFix Physiotherapy Clinic.",
    overview: [
      "Exercise therapy uses planned and progressively adjusted activity to improve strength, mobility, balance, endurance and task performance. It is a core component of rehabilitation for many musculoskeletal and neurological conditions.",
      "The programme is based on an assessment of your current capacity, symptoms, health status and functional goals. Exercise selection and loading are reviewed as you adapt, rather than relying on the same routine for every patient.",
    ],
    evidence: [
      "Exercise selection follows an assessment of symptoms, range of motion, strength, balance, endurance and the activities that matter to the patient.",
      "Programs may combine progressive resistance exercise, aerobic conditioning, balance work and task-specific practice. The mix and starting load depend on the person's presentation and goals.",
      "Progress is reviewed using functional measures and the patient's response during and after activity. Load, range, volume or task complexity is adjusted rather than following a fixed routine for everyone.",
      "Exercise is a core part of rehabilitation for many musculoskeletal and neurological conditions, but the appropriate dose and exercise choice vary by diagnosis, irritability, healing stage and comorbidities.",
    ],
    contraindications: [
      "Pause exercise and arrange medical assessment for new chest pain, fainting, unexplained severe breathlessness, fever with systemic illness or suspected acute fracture.",
      "New or rapidly worsening limb weakness, saddle sensory loss, or new bladder or bowel dysfunction requires urgent medical assessment rather than routine exercise progression.",
      "After surgery or fracture, follow the treating surgeon's or medical team's loading and movement precautions.",
    ],
    conditionsTreated: [
      "Post-injury weakness",
      "Chronic low back pain",
      "Arthritis and joint pain",
      "Post-surgical deconditioning",
      "Balance and mobility problems",
      "Postural dysfunction",
    ],
    benefits: [
      "Rebuilds strength and stability",
      "Improves flexibility and endurance",
      "Reduces the risk of re-injury",
      "Supports long-term independence",
      "Empowers you to self-manage",
    ],
    process: [
      {
        title: "Functional Assessment",
        description: "We measure your strength, range and movement quality.",
      },
      {
        title: "Programme Design",
        description: "A graded, personalized exercise plan matched to your goals.",
      },
      {
        title: "Supervised Training",
        description: "Guided sessions to ensure correct technique and safe progression.",
      },
      {
        title: "Progression & Review",
        description: "We advance your programme as your strength and function improve.",
      },
    ],
    equipment: [
      "Resistance bands & weights",
      "Balance & stability trainers",
      "Exercise mats & gym ball",
      "Parallel bars",
    ],
    faqs: [
      {
        q: "Do I need to be fit to start?",
        a: "No. Programmes start at your current level and build up gradually and safely.",
      },
      {
        q: "Can I do the exercises at home?",
        a: "Yes — we provide a clear home programme with guidance so you can continue between sessions.",
      },
      {
        q: "How soon will I see results?",
        a: "Most patients feel stronger within 2–4 weeks of consistent training.",
      },
    ],
    related: ["manual-therapy", "sports-rehabilitation", "post-surgical-rehabilitation"],
  },
  {
    slug: "electrotherapy",
    title: "Electrotherapy",
    shortTitle: "Electrotherapy",
    icon: Zap,
    tagline: "Modern modalities to accelerate healing and control pain",
    metaTitle: "Electrotherapy in Multan | TENS, Ultrasound & More — PainFix",
    metaDescription:
      "Electrotherapy in Multan, including TENS and ultrasound, may support pain management within an individual physiotherapy plan at PainFix.",
    overview: [
      "Electrotherapy includes different modalities, such as TENS, therapeutic ultrasound and electrical muscle stimulation. Depending on the modality and clinical presentation, it may be used to modulate pain or assist muscle activation.",
      "It is an adjunct to assessment-led rehabilitation, not a replacement for exercise, education or appropriate medical care. Our clinicians screen for precautions, select a modality only when indicated and review the patient's response.",
    ],
    evidence: [
      "Electrotherapy is an adjunct, not a stand-alone cure. TENS may provide short-term pain modulation for some people; response is individual and should be reviewed against meaningful functional goals.",
      "Therapeutic ultrasound and electrical muscle stimulation have different indications and evidence bases. They should not be presented as interchangeable treatments or assumed to accelerate tissue healing in every condition.",
      "The clinician selects a modality only when it fits the assessment, explains the expected benefit and limitations, and combines it with active rehabilitation when appropriate.",
      "Treatment response is reassessed. If a modality does not improve comfort, movement or participation, the plan should be changed rather than continued automatically.",
    ],
    contraindications: [
      "Screen for implanted electronic devices, pregnancy where treatment would involve the abdomen or pelvis, suspected or confirmed thrombosis, active bleeding, impaired sensation and compromised skin before selecting a modality.",
      "Precautions are modality- and body-region-specific. Avoid placing electrodes over the anterior neck or across the chest, and follow device-specific guidance for pacemakers and other implanted devices.",
      "Do not use electrotherapy to delay assessment of unexplained pain, progressive neurological symptoms, suspected infection or other red flags.",
    ],
    conditionsTreated: [
      "Acute and chronic pain",
      "Muscle spasm",
      "Soft-tissue injuries",
      "Nerve pain",
      "Swelling and inflammation",
      "Slow-healing injuries",
    ],
    benefits: [
      "Effective, drug-free pain relief",
      "Reduced inflammation and swelling",
      "Faster tissue healing",
      "Improved muscle activation",
      "Comfortable and non-invasive",
    ],
    process: [
      {
        title: "Assessment",
        description: "We confirm electrotherapy is safe and suitable for your condition.",
      },
      {
        title: "Modality Selection",
        description: "The right technique and dosage is chosen for your goals.",
      },
      {
        title: "Treatment",
        description: "A comfortable, targeted session applied to the affected area.",
      },
      {
        title: "Integration",
        description: "Combined with manual therapy and exercise for the best outcome.",
      },
    ],
    equipment: [
      "TENS units",
      "Therapeutic ultrasound",
      "Electrical muscle stimulation (EMS)",
      "Interferential therapy (IFT)",
    ],
    faqs: [
      {
        q: "Does electrotherapy hurt?",
        a: "No. You feel a mild tingling or warmth, and intensity is always kept comfortable.",
      },
      {
        q: "Is it safe?",
        a: "Yes, when applied by trained physiotherapists after screening for contraindications.",
      },
      {
        q: "Will it cure my problem alone?",
        a: "It works best as part of a complete plan that includes exercise and manual therapy.",
      },
    ],
    related: ["pain-management", "manual-therapy", "sports-rehabilitation"],
  },
  {
    slug: "sports-rehabilitation",
    title: "Sports Rehabilitation",
    shortTitle: "Sports Rehab",
    icon: Trophy,
    tagline: "Return to sport stronger, safer and more confident",
    metaTitle: "Sports Rehabilitation in Multan | Injury Recovery — PainFix",
    metaDescription:
      "Sports injury rehabilitation in Multan for sprains and muscle strains. Restore strength and plan a graded return to sport with PainFix.",
    overview: [
      "Sports rehabilitation helps athletes and active individuals recover from injury, regain performance and reduce the risk of future problems. We combine hands-on treatment, progressive strengthening and sport-specific training.",
      "Whether you are a weekend runner or a competitive athlete, we build a return-to-sport plan around your sport, position and goals.",
    ],
    conditionsTreated: [
      "Sprains and strains",
      "Ligament and tendon injuries",
      "Muscle tears",
      "Overuse injuries",
      "Post-operative sports injuries",
      "Recurrent injuries",
    ],
    benefits: [
      "Safe, structured return to sport",
      "Restored strength and power",
      "Improved movement efficiency",
      "Reduced risk of re-injury",
      "Performance-focused conditioning",
    ],
    process: [
      {
        title: "Injury Assessment",
        description: "We diagnose the injury and understand your sport demands.",
      },
      {
        title: "Recovery Phase",
        description: "Pain control, mobility and early loading of the injured tissue.",
      },
      {
        title: "Strength & Power",
        description: "Progressive, sport-specific strengthening and conditioning.",
      },
      {
        title: "Return to Sport",
        description: "Testing and drills to confirm you're ready to compete safely.",
      },
    ],
    equipment: [
      "Resistance & plyometric equipment",
      "Agility and balance trainers",
      "Functional testing tools",
    ],
    faqs: [
      {
        q: "How long until I can return to sport?",
        a: "It depends on the injury, but we use objective criteria to make sure your return is safe.",
      },
      {
        q: "Do you treat non-professional athletes?",
        a: "Absolutely — programmes are tailored to every level, from beginners to competitors.",
      },
      {
        q: "Can you help prevent future injuries?",
        a: "Yes, prevention and conditioning are a core part of every plan.",
      },
    ],
    related: ["exercise-therapy", "manual-therapy", "post-surgical-rehabilitation"],
  },
  {
    slug: "home-physiotherapy",
    title: "Home Physiotherapy",
    shortTitle: "Home Physio",
    icon: Home,
    tagline: "Professional physiotherapy in the comfort of your home",
    metaTitle: "Home Physiotherapy in Multan | Home Visits — PainFix",
    metaDescription:
      "Home physiotherapy in Multan for older adults, post-surgical recovery and people with mobility limits. Ask PainFix about availability.",
    overview: [
      "Home physiotherapy brings expert, one-on-one treatment directly to you — ideal for elderly patients, those recovering from surgery, and anyone who finds travel difficult.",
      "You receive the same personalized assessment, treatment and rehabilitation you would at the clinic, delivered with full attention in a familiar, comfortable environment.",
    ],
    conditionsTreated: [
      "Post-surgical recovery",
      "Stroke and neurological rehabilitation",
      "Elderly mobility and balance",
      "Chronic pain and arthritis",
      "Bed-bound and reduced-mobility patients",
      "Post-fracture rehabilitation",
    ],
    benefits: [
      "No travel or waiting rooms",
      "One-to-one focused care",
      "Comfortable, familiar surroundings",
      "Family can be involved in care",
      "Ideal for reduced mobility",
    ],
    process: [
      {
        title: "Request a Visit",
        description: "Share your details and needs through our home-visit form or WhatsApp.",
      },
      {
        title: "Home Assessment",
        description: "A physiotherapist evaluates you and your home environment.",
      },
      {
        title: "Treatment Plan",
        description: "A personalized plan delivered in the comfort of your home.",
      },
      {
        title: "Ongoing Care",
        description: "Scheduled visits with progress tracking and family guidance.",
      },
    ],
    equipment: ["Portable therapy equipment", "Mobility & transfer aids", "Home exercise tools"],
    faqs: [
      {
        q: "Which areas do you cover?",
        a: "We serve Multan city and nearby areas. Contact us to confirm coverage for your location.",
      },
      {
        q: "How long is a home session?",
        a: "A typical home session lasts 45–60 minutes depending on your treatment needs.",
      },
      {
        q: "Do you bring the equipment?",
        a: "Yes — our physiotherapists bring the portable equipment required for your treatment.",
      },
    ],
    related: ["post-surgical-rehabilitation", "stroke-rehabilitation", "exercise-therapy"],
  },
  {
    slug: "post-surgical-rehabilitation",
    title: "Post Surgical Rehabilitation",
    shortTitle: "Post-Surgical Rehab",
    icon: ShieldPlus,
    tagline: "Guided recovery to help you heal fully after surgery",
    metaTitle: "Post-Surgical Rehab in Multan | PainFix Physio",
    metaDescription:
      "Post-surgical rehabilitation in Multan after orthopaedic surgery. Restore strength, mobility and daily function with physiotherapy at PainFix.",
    overview: [
      "Post-surgical rehabilitation is essential to regain strength, movement and function after an operation. A structured programme helps you heal safely, avoid complications and return to your normal life sooner.",
      "We work in stages — protecting the healing tissue, restoring range of motion, and progressively rebuilding strength — always guided by your surgeon's protocol and your progress.",
    ],
    conditionsTreated: [
      "Joint replacement (knee, hip)",
      "Ligament reconstruction (ACL)",
      "Fracture fixation recovery",
      "Spinal surgery rehabilitation",
      "Shoulder and rotator cuff surgery",
      "Tendon repair recovery",
    ],
    benefits: [
      "Faster, safer recovery",
      "Reduced pain and swelling",
      "Restored range of motion",
      "Rebuilt strength and function",
      "Lower risk of complications",
    ],
    process: [
      {
        title: "Protection Phase",
        description: "Gentle movement and pain control to protect the healing tissue.",
      },
      {
        title: "Mobility Phase",
        description: "Restoring range of motion and reducing stiffness safely.",
      },
      {
        title: "Strengthening Phase",
        description: "Progressive loading to rebuild strength and stability.",
      },
      {
        title: "Functional Phase",
        description: "Return to daily activities, work and sport with confidence.",
      },
    ],
    equipment: [
      "CPM & mobility aids",
      "Resistance & balance equipment",
      "Electrotherapy for pain & swelling",
    ],
    faqs: [
      {
        q: "When should I start rehab after surgery?",
        a: "Often within days, following your surgeon's guidance. Early, safe movement improves outcomes.",
      },
      {
        q: "Do you follow my surgeon's protocol?",
        a: "Yes — we align your programme with your surgeon's instructions and your recovery stage.",
      },
      {
        q: "How long does recovery take?",
        a: "It varies by procedure, but we set clear milestones and progress you safely at each stage.",
      },
    ],
    related: ["exercise-therapy", "manual-therapy", "home-physiotherapy"],
  },
  {
    slug: "stroke-rehabilitation",
    title: "Stroke Rehabilitation",
    shortTitle: "Stroke Rehab",
    icon: Brain,
    tagline: "Neurological rehabilitation to rebuild movement and independence",
    metaTitle: "Stroke Rehabilitation in Multan | PainFix Physio",
    metaDescription:
      "Stroke rehabilitation in Multan. Specialised neuro-physiotherapy to restore movement, balance and independence after stroke. Clinic and home visits at PainFix.",
    overview: [
      "Stroke rehabilitation helps patients regain movement, balance, coordination and independence after a stroke. Early, consistent and specialised physiotherapy is key to maximising recovery.",
      "Our neuro-focused programmes retrain the brain and body through repetitive, task-specific practice, strengthening and balance work — available both in clinic and at home.",
    ],
    conditionsTreated: [
      "Weakness on one side (hemiplegia)",
      "Balance and walking difficulty",
      "Loss of coordination",
      "Muscle tightness (spasticity)",
      "Reduced hand and arm function",
      "Fall risk and mobility loss",
    ],
    benefits: [
      "Improved movement and control",
      "Better balance and walking",
      "Greater independence in daily life",
      "Reduced risk of falls",
      "Support for patients and families",
    ],
    process: [
      {
        title: "Neuro Assessment",
        description: "A detailed evaluation of movement, tone, balance and function.",
      },
      {
        title: "Task-Specific Training",
        description: "Repetitive practice of real-life movements to retrain control.",
      },
      {
        title: "Strength & Balance",
        description: "Targeted work to improve stability and reduce fall risk.",
      },
      {
        title: "Independence Training",
        description: "Building the skills needed for daily activities and mobility.",
      },
    ],
    equipment: [
      "Balance & gait trainers",
      "Parallel bars",
      "Functional rehab tools",
      "Mobility aids",
    ],
    faqs: [
      {
        q: "When should stroke rehab begin?",
        a: "As early as it is medically safe. Early rehabilitation leads to better recovery.",
      },
      {
        q: "Can rehab be done at home?",
        a: "Yes — we offer home-based neuro rehabilitation for patients who cannot travel.",
      },
      {
        q: "How long does recovery take?",
        a: "Recovery is gradual and individual; consistent therapy over months gives the best results.",
      },
    ],
    related: ["home-physiotherapy", "exercise-therapy", "manual-therapy"],
  },
  {
    slug: "pain-management",
    title: "Pain Management",
    shortTitle: "Pain Management",
    icon: Activity,
    tagline: "Lasting relief through evidence-based, drug-free physiotherapy",
    metaTitle: "Pain Management in Multan | PainFix Physiotherapy",
    metaDescription:
      "Physiotherapy-led pain management in Multan for acute and persistent pain, focused on function, movement and individual goals at PainFix.",
    overview: [
      "Our pain management approach treats the root cause of your pain, not just the symptoms. We combine manual therapy, exercise, electrotherapy and education to provide lasting, drug-free relief.",
      "Whether your pain is recent or long-standing, we build a personalized plan that helps you move better, feel better and return to the activities you enjoy.",
    ],
    conditionsTreated: [
      "Chronic back and neck pain",
      "Arthritis and joint pain",
      "Nerve pain and sciatica",
      "Muscle and postural pain",
      "Persistent post-injury pain",
      "Headaches of musculoskeletal origin",
    ],
    benefits: [
      "Targets the cause, not just symptoms",
      "Drug-free, non-invasive relief",
      "Improved movement and function",
      "Better sleep and quality of life",
      "Long-term self-management skills",
    ],
    process: [
      { title: "Pain Assessment", description: "We identify the source and drivers of your pain." },
      {
        title: "Multimodal Treatment",
        description: "A blend of manual therapy, electrotherapy and exercise.",
      },
      {
        title: "Education",
        description: "Understanding your pain to reduce fear and improve recovery.",
      },
      {
        title: "Self-Management",
        description: "Strategies and exercises to keep pain under control long-term.",
      },
    ],
    equipment: ["Electrotherapy modalities", "Manual therapy tools", "Exercise equipment"],
    faqs: [
      {
        q: "Can physiotherapy really reduce chronic pain?",
        a: "Yes — evidence shows active, personalized physiotherapy is highly effective for chronic pain.",
      },
      {
        q: "Will I become dependent on treatment?",
        a: "No. Our goal is to give you the tools to manage your pain independently.",
      },
      {
        q: "Do I need a referral?",
        a: "No referral is needed — you can book an assessment directly with us.",
      },
    ],
    related: ["manual-therapy", "electrotherapy", "posture-ergonomic-assessment"],
  },
  {
    slug: "posture-ergonomic-assessment",
    title: "Posture & Ergonomic Assessment",
    shortTitle: "Posture & Ergonomics",
    icon: PersonStanding,
    tagline: "Correct posture and workspace habits to prevent pain",
    metaTitle: "Posture Assessment in Multan | PainFix Physio",
    metaDescription:
      "Posture and ergonomic assessment in Multan. Identify and correct posture and workplace habits that cause pain. Practical, personalized advice at PainFix.",
    overview: [
      "Poor posture and workstation setup are among the most common causes of neck, back and shoulder pain. Our posture and ergonomic assessment identifies the habits and positions driving your discomfort.",
      "You receive practical, personalized recommendations — from workstation adjustments to targeted exercises — to reduce strain and prevent recurring pain.",
    ],
    conditionsTreated: [
      "Neck and shoulder pain",
      "Upper and lower back pain",
      "Work-related strain injuries",
      "Tension headaches",
      "Rounded shoulders & forward head posture",
      "Repetitive strain injuries",
    ],
    benefits: [
      "Identifies the cause of postural pain",
      "Practical workstation improvements",
      "Reduced strain during work and study",
      "Targeted corrective exercises",
      "Prevents recurring problems",
    ],
    process: [
      {
        title: "Postural Analysis",
        description: "We assess your standing, sitting and working posture.",
      },
      {
        title: "Ergonomic Review",
        description: "Evaluation of your workstation and daily positions.",
      },
      {
        title: "Correction Plan",
        description: "Personalized adjustments and corrective exercises.",
      },
      { title: "Follow-Up", description: "We review your changes and refine your programme." },
    ],
    equipment: ["Postural assessment tools", "Corrective exercise equipment"],
    faqs: [
      {
        q: "Who needs a posture assessment?",
        a: "Anyone with recurring neck, back or shoulder pain, or who works long hours at a desk.",
      },
      {
        q: "Can better posture really reduce pain?",
        a: "Yes — correcting posture and workstation habits significantly reduces strain and pain.",
      },
      {
        q: "Do you assess home offices?",
        a: "Yes, we provide guidance for home, office and study setups.",
      },
    ],
    related: ["pain-management", "exercise-therapy", "manual-therapy"],
  },
  {
    slug: "hijama-cupping-therapy",
    title: "Hijama (Cupping Therapy)",
    shortTitle: "Hijama",
    icon: CircleDot,
    tagline: "Traditional wet and dry cupping delivered safely under professional supervision.",
    metaTitle: "Hijama (Cupping Therapy) in Multan | PainFix Physiotherapy",
    metaDescription:
      "Hijama (cupping therapy) at PainFix, Multan, with single-use equipment, trained practitioners and personalised aftercare.",
    overview: [
      "Hijama, also known as cupping therapy, is a traditional treatment in which suction cups are applied to the skin to encourage blood flow and relaxation of the underlying tissue. At PainFix Physiotherapy Clinic we offer Hijama as a complementary therapy alongside our evidence-based physiotherapy services.",
      "Every session is performed by trained practitioners using single-use, sterile equipment in a clean, private treatment room. We assess your suitability first, explain each step, and combine cupping with physiotherapy guidance where appropriate so you get safe, well-rounded care.",
    ],
    conditionsLabel: "Commonly Requested For",
    conditionsTreated: [
      "General muscle tension and stiffness",
      "Back and shoulder tightness",
      "Neck tension linked to posture and stress",
      "Muscular fatigue and heaviness",
      "Relaxation and general wellbeing",
      "As a complement to a physiotherapy programme",
    ],
    benefits: [
      "May help reduce the sensation of muscle tightness",
      "Promotes a feeling of relaxation and comfort",
      "Performed with single-use, sterile equipment",
      "Carried out by trained, supervised practitioners",
      "Personalised assessment before every session",
      "Integrated with physiotherapy advice and aftercare",
    ],
    evidence: [
      "Research on cupping therapy is still developing. Some studies suggest it may provide short-term relief from certain types of musculoskeletal pain and muscle tension, but the overall quality of evidence is limited.",
      "At PainFix, we position Hijama as a complementary therapy — not a replacement for physiotherapy, medication or medical treatment. We are transparent about what it can and cannot do, and we recommend it only when it is appropriate for you.",
    ],
    contraindications: [
      "Bleeding disorders or use of blood-thinning medication",
      "Pregnancy (unless cleared by your doctor)",
      "Skin infections, wounds or inflammation at the treatment site",
      "Uncontrolled diabetes or very fragile skin",
      "Severe anaemia or a recent significant illness",
      "Always tell us about your medical history so we can keep you safe.",
    ],
    process: [
      {
        title: "Assessment",
        description:
          "We review your medical history and confirm Hijama is suitable and safe for you.",
      },
      {
        title: "Preparation",
        description: "The treatment area is cleaned and sterile, single-use equipment is prepared.",
      },
      {
        title: "Cupping",
        description:
          "Suction cups are applied for a controlled time; wet cupping includes tiny, superficial scratches.",
      },
      {
        title: "Aftercare",
        description:
          "We clean the area, advise on skin care and give guidance for the following days.",
      },
    ],
    equipment: [
      "Single-use sterile cupping sets",
      "Medical-grade antiseptics",
      "Disposable protective supplies",
    ],
    faqs: [
      {
        q: "Is Hijama safe?",
        a: "When performed by trained practitioners with sterile, single-use equipment and proper assessment, Hijama is generally well tolerated. We screen for conditions that make it unsafe before treating you.",
      },
      {
        q: "Does Hijama hurt?",
        a: "Most people feel a tugging or tightness from the suction rather than pain. Wet cupping involves very small, superficial scratches that are usually only mildly uncomfortable.",
      },
      {
        q: "Is the equipment reused?",
        a: "No. We use single-use, sterile equipment for every client and follow strict hygiene protocols.",
      },
      {
        q: "Can Hijama replace physiotherapy?",
        a: "No. We offer Hijama as a complementary therapy. For lasting results with pain and movement problems, we recommend it alongside a proper physiotherapy assessment and plan.",
      },
    ],
    related: ["pain-management", "manual-therapy", "exercise-therapy"],
  },

  {
    slug: "dry-needling",
    title: "Dry Needling",
    shortTitle: "Dry Needling",
    icon: Syringe,
    tagline: "Targeted dry needling as an adjunct to an individualised rehabilitation plan",
    metaTitle: "Dry Needling in Multan | PainFix Physiotherapy Clinic",
    metaDescription:
      "Dry needling in Multan at PainFix. Assessment-led care for selected muscle pain, with informed consent and active rehabilitation.",
    overview: [
      "Dry needling uses a fine, sterile, single-use needle in selected muscle or myofascial tissues. It may be considered for some people with musculoskeletal pain after a clinical assessment.",
      "It is an optional adjunct, not a stand-alone cure and not the same as acupuncture. The clinician explains expected benefits, uncertainty, alternatives and material risks before treatment. When appropriate, it is combined with movement, exercise and self-management.",
    ],
    conditionsLabel: "Presentations Where It May Be Considered",
    conditionsTreated: [
      "Selected cases of myofascial pain",
      "Local muscle tenderness associated with neck or back pain",
      "Some shoulder and upper-limb musculoskeletal pain presentations",
      "Selected sports-related muscle pain",
    ],
    benefits: [
      "May provide short-term symptom relief for some people",
      "Can support participation in movement and exercise",
      "Treatment is selected according to assessment and patient preference",
      "Sterile, single-use needles",
    ],
    evidence: [
      "Research suggests dry needling may offer short-term pain improvement for some musculoskeletal presentations, but effects vary and evidence differs by condition. It is not a guaranteed release of a muscle knot or a cure for the underlying condition.",
      "At PainFix, dry needling is considered only when clinically appropriate and acceptable to the patient. Progress is judged by meaningful changes in pain, movement and function.",
    ],
    contraindications: [
      "Tell the clinician about anticoagulants, bleeding disorders, immune suppression, pregnancy, significant needle anxiety, allergies, recent surgery and relevant medical conditions.",
      "Needling is avoided through infected, damaged or compromised skin and in areas where the clinician judges the risk unacceptable.",
      "Needling around the chest, upper back and other anatomically sensitive regions carries specific risks, including pneumothorax. Only appropriately trained clinicians should treat these regions using strict anatomical precautions.",
      "Temporary soreness or bruising can occur. Seek prompt medical assessment for unexpected shortness of breath, chest pain, fainting or other severe symptoms after needling.",
    ],
    process: [
      {
        title: "Clinical Assessment",
        description:
          "We review symptoms, medical history, goals and whether dry needling is appropriate.",
      },
      {
        title: "Informed Choice",
        description: "The clinician explains likely benefits, limitations, risks and alternatives.",
      },
      {
        title: "Targeted Treatment",
        description: "If indicated, a trained clinician uses sterile, single-use needles.",
      },
      {
        title: "Reassessment",
        description:
          "We review your response and connect treatment with suitable movement and exercise.",
      },
    ],
    equipment: [
      "Sterile single-use filiform needles",
      "Clinical sharps disposal container",
    ],
    faqs: [
      {
        q: "Is dry needling the same as acupuncture?",
        a: "No. Dry needling and acupuncture have different clinical frameworks and approaches, even though both use fine needles.",
      },
      {
        q: "Does dry needling hurt?",
        a: "Sensation varies. You may feel a brief prick, ache or muscle twitch. Temporary soreness or a small bruise can occur.",
      },
      {
        q: "Can dry needling cure back or neck pain?",
        a: "No single technique cures every cause of pain. Dry needling may help some people with short-term symptoms, but assessment and progressive rehabilitation remain important.",
      },
      {
        q: "Is dry needling suitable for everyone?",
        a: "No. Suitability depends on your health history, medication, treatment area, symptoms and preferences. The clinician screens for precautions and discusses alternatives.",
      },
    ],
    related: ["manual-therapy", "exercise-therapy", "pain-management", "electrotherapy"],
  },
  {
    slug: "acupuncture",
    title: "Acupuncture",
    shortTitle: "Acupuncture",
    icon: Sparkles,
    tagline: "Individualised acupuncture offered as an optional adjunct for selected pain presentations",
    metaTitle: "Acupuncture in Multan | PainFix Physiotherapy Clinic",
    metaDescription:
      "Acupuncture in Multan at PainFix Physiotherapy Clinic. Learn about assessment, suitability, safety and its role as an adjunct to personalised pain management.",
    overview: [
      "Acupuncture involves inserting fine, sterile, single-use needles at selected points. Some patients consider it as an adjunct for symptom management, depending on their presentation, preferences and clinical assessment.",
      "Evidence and expected effects vary by condition. Acupuncture is not a substitute for medical diagnosis or indicated treatment. At PainFix, suitability, possible benefits, limitations and risks are discussed before treatment.",
    ],
    conditionsLabel: "Presentations That May Be Discussed",
    conditionsTreated: [
      "Selected musculoskeletal pain presentations",
      "Some people with persistent neck or back pain",
      "Selected cases where a patient prefers to discuss acupuncture as an adjunct",
    ],
    benefits: [
      "An optional, individualised adjunct for selected patients",
      "May help some people manage symptoms in the short term",
      "Treatment choice is discussed through informed consent",
      "Can be considered alongside active rehabilitation",
    ],
    evidence: [
      "Evidence for acupuncture varies across conditions and outcomes. Some guidelines support consideration for selected pain conditions, while other presentations have uncertain or limited evidence. Response is individual and benefit should not be assumed.",
      "Acupuncture at PainFix is not presented as a cure, detoxification method or replacement for necessary medical care. The plan is reviewed if it does not support the patient's agreed goals.",
    ],
    contraindications: [
      "Tell the clinician if you take anticoagulants, have a bleeding disorder, are pregnant, have immune suppression, a history of fainting with needles or a significant medical condition.",
      "Needles are not inserted through infected, damaged or compromised skin. Treatment location and technique are adapted to the clinical assessment.",
      "Only sterile, single-use needles are used. Minor bleeding, bruising, temporary soreness or light-headedness can occur; serious complications are uncommon but possible.",
    ],
    process: [
      {
        title: "Assessment",
        description: "We review your symptoms, health history, current treatment and goals.",
      },
      {
        title: "Suitability & Consent",
        description: "The clinician discusses evidence, uncertainty, risks and alternatives.",
      },
      {
        title: "Acupuncture Session",
        description: "If appropriate and agreed, sterile single-use needles are applied.",
      },
      {
        title: "Review",
        description:
          "Your response and functional progress are reviewed before deciding whether to continue.",
      },
    ],
    equipment: [
      "Sterile single-use acupuncture needles",
      "Clinical sharps disposal container",
    ],
    faqs: [
      {
        q: "What is acupuncture used for?",
        a: "Some people consider acupuncture as an adjunct for selected pain conditions. Whether it is reasonable depends on the diagnosis, evidence, preferences and medical history.",
      },
      {
        q: "Is acupuncture painful?",
        a: "Many people feel little discomfort, but a brief prick, ache, mild bleeding or bruising can occur. Light-headedness is also possible.",
      },
      {
        q: "Is acupuncture a replacement for physiotherapy or medical treatment?",
        a: "No. It should not replace assessment, prescribed medical care or active rehabilitation when those are indicated.",
      },
      {
        q: "Are the needles reused?",
        a: "No. Sterile, single-use needles are used and disposed of in an approved sharps container.",
      },
    ],
    related: ["pain-management", "manual-therapy", "exercise-therapy", "dry-needling"],
  },
];

export const serviceMap = Object.fromEntries(services.map((s) => [s.slug, s]));

export function getService(slug: string): Service | undefined {
  return serviceMap[slug];
}
