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
    tagline: "Hands-on care to support comfortable movement as part of rehabilitation",
    metaTitle: "Manual Therapy in Multan | Hands-On Physiotherapy — PainFix",
    metaDescription:
      "Manual therapy in Multan for joint stiffness, restricted movement and pain. Care may include joint mobilisation and soft-tissue techniques at PainFix.",
    overview: [
      "Manual therapy uses hands-on techniques such as joint mobilisation and soft-tissue techniques to address pain, stiffness or movement restriction when the assessment indicates they may help. Effects vary, and treatment is selected according to the person's presentation, preferences and response.",
      "Assessment considers symptoms, movement, relevant medical history and functional goals. Manual therapy may be used as a short-term adjunct to support movement or comfort, alongside education and progressive exercise; it is not a stand-alone solution or a guaranteed route to lasting relief.",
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
      "Possible short-term change in pain or movement for some presentations",
      "Support for comfortable movement when clinically appropriate",
      "A hands-on option within a broader rehabilitation plan",
      "Individualised treatment based on assessment and response",
      "Non-invasive techniques, with suitability and precautions checked first",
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
        a: "The sensation depends on the technique and your presentation. Treatment should be discussed and adjusted to your comfort; tell your physiotherapist if symptoms increase or you feel unwell.",
      },
      {
        q: "How many sessions will I need?",
        a: "There is no reliable fixed session count. The number and frequency of visits depend on the condition, goals, response to treatment and the role of active rehabilitation. Progress is reviewed rather than promised in advance.",
      },
      {
        q: "Can it be combined with exercise?",
        a: "It may be combined with an individual exercise programme when appropriate. Exercise, education and self-management remain important parts of care.",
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
    tagline: "Selected electrotherapy options for pain modulation and muscle activation",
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
      "TENS may provide short-term pain modulation for some people",
      "Electrical stimulation may assist muscle activation in selected cases",
      "Effects depend on the modality, condition and individual response",
      "Used as an adjunct when it supports a defined rehabilitation goal",
      "Suitability and precautions are checked before treatment",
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
        a: "Sensation varies by modality and setting. TENS commonly produces a tingling sensation; ultrasound and muscle stimulation feel different. Tell the clinician if treatment is painful, uncomfortable or causes unexpected symptoms.",
      },
      {
        q: "Is it safe?",
        a: "Safety depends on the modality, body region, equipment settings and individual health factors. A physiotherapist should screen for relevant precautions and explain the expected sensation and limitations.",
      },
      {
        q: "Will it cure my problem alone?",
        a: "It is not a cure on its own. When appropriate, it may be used alongside exercise, education and other care selected for your condition.",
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
      "Post-surgical rehabilitation can help restore movement, strength and function after an operation. Timing and progression depend on the procedure, tissue healing, medical status and the surgeon's precautions; rehabilitation cannot guarantee prevention of complications or a faster return to normal activities.",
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
      "Progressive restoration of movement within surgical precautions",
      "Support with pain and swelling management where appropriate",
      "Gradual rebuilding of strength and functional capacity",
      "Task-specific preparation for daily activities",
      "Monitoring for concerns that need surgical or medical review",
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
        a: "Timing varies by operation and the person's medical status. Start only when the treating team says mobilisation is appropriate, and follow the surgeon's protocol and weight-bearing or movement precautions.",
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
      "Stroke rehabilitation addresses movement, balance, coordination and daily function after stroke. It begins when the person is medically stable and the stroke team considers mobilisation safe. Timing, intensity and goals are individualised.",
      "Rehabilitation may include repeated, task-specific practice, strengthening, balance and mobility training. The programme is adjusted for medical status, fatigue, cognition, communication, goals and the level of assistance required; clinic or home suitability is assessed individually.",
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
        a: "The stroke team determines when rehabilitation is safe and what intensity is appropriate. Very early or excessive mobilisation is not automatically better; timing and dose depend on the person's condition.",
      },
      {
        q: "Can rehab be done at home?",
        a: "Yes — we offer home-based neuro rehabilitation for patients who cannot travel.",
      },
      {
        q: "How long does recovery take?",
        a: "Recovery varies with stroke severity, lesion characteristics, complications, cognition, mood, support and rehabilitation opportunities. Improvement may continue over time, but no fixed timeline or outcome can be promised.",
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
      "Pain management begins with assessment of the person's symptoms, function, health history and possible contributing factors. Care may combine education, graded activity, exercise and selected adjuncts such as manual therapy or electrotherapy when appropriate; no single approach guarantees lasting relief.",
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
        a: "Physiotherapy can help some people with persistent pain improve function, activity tolerance and self-management. Response varies, and the plan should be tailored to the person's presentation and reviewed over time.",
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
    tagline: "Workstation and movement advice to support comfort at work",
    metaTitle: "Posture Assessment in Multan | PainFix Physio",
    metaDescription:
      "Posture and ergonomic assessment in Multan. Identify and correct posture and workplace habits that cause pain. Practical, personalized advice at PainFix.",
    overview: [
      "Workstation setup and sustained positions can influence comfort for some people, but posture alone does not explain most neck, back or shoulder pain. An ergonomic assessment reviews work demands, symptom behaviour and practical adjustments that may improve comfort and task tolerance.",
      "You receive practical recommendations such as workstation adjustments, movement breaks and exercises where indicated. These may help manage symptoms and work demands, but cannot guarantee prevention of future pain.",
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
      "Supports practical strategies for managing recurring symptoms",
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
        a: "Adjusting a workstation or varying positions may improve comfort for some people. There is no single ideal posture, and changes should be based on the person's symptoms, tasks and preferences.",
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
];

export const serviceMap = Object.fromEntries(services.map((s) => [s.slug, s]));

export function getService(slug: string): Service | undefined {
  return serviceMap[slug];
}
