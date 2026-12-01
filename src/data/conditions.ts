import type { Faq } from "./services";

export interface Condition {
  slug: string;
  title: string;
  summary: string; // short description for cards
  icon: string; // emoji marker for lightweight rendering
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  symptoms: string[];
  causes: string[];
  riskFactors: string[];
  whenToSee: string[];
  howWeTreat: string[];
  recovery: string;
  urgentWarning?: string;
  faqs: Faq[];
  relatedServices: string[];
}

export const conditions: Condition[] = [
  {
    slug: "back-pain",
    title: "Back Pain",
    summary: "Relief from aching, stiffness and pain that limits everyday movement.",
    icon: "🩺",
    metaTitle: "Back Pain Treatment in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Effective back pain treatment in Multan. Understand causes, symptoms and how our evidence-based physiotherapy relieves back pain and restores movement.",
    intro: [
      "Back pain is one of the most common reasons people seek physiotherapy. It can range from a dull, constant ache to a sudden, sharp sensation, and may affect your ability to work, sleep and move comfortably.",
      "Most back pain responds very well to physiotherapy that addresses the underlying cause — restoring movement, building strength and preventing recurrence.",
    ],
    symptoms: [
      "Aching or stiffness along the spine",
      "Sharp or shooting pain",
      "Pain that worsens with bending or lifting",
      "Muscle tightness or spasm",
      "Reduced flexibility or range of motion",
    ],
    causes: [
      "Muscle or ligament strain",
      "Poor posture and prolonged sitting",
      "Disc problems",
      "Heavy or incorrect lifting",
      "Weak core and back muscles",
    ],
    riskFactors: [
      "Sedentary lifestyle",
      "Being overweight",
      "Occupations involving lifting or sitting",
      "Age-related changes",
      "Previous back injury",
    ],
    whenToSee: [
      "Pain lasting more than a few days",
      "Pain that radiates into the legs",
      "Numbness, tingling or weakness",
      "Pain that disturbs sleep",
      "Difficulty with daily activities",
    ],
    howWeTreat: [
      "Detailed assessment to identify the cause",
      "Manual therapy to relieve pain and stiffness",
      "Personalized core and back strengthening",
      "Posture and ergonomic correction",
      "Education to prevent future episodes",
    ],
    recovery:
      "Most patients experience meaningful relief within a few weeks of consistent physiotherapy, with a full programme designed to prevent recurrence.",
    faqs: [
      {
        q: "Should I rest or stay active with back pain?",
        a: "Gentle activity is usually better than bed rest. We guide you on safe movement.",
      },
      {
        q: "Do I need an MRI?",
        a: "Most back pain does not require imaging. We advise you if further investigation is needed.",
      },
    ],
    relatedServices: ["manual-therapy", "exercise-therapy", "pain-management"],
  },
  {
    slug: "neck-pain",
    title: "Neck Pain",
    summary: "Ease stiffness, headaches and pain caused by posture, strain or injury.",
    icon: "🦴",
    metaTitle: "Neck Pain Treatment in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Neck pain treatment in Multan. Relieve stiffness, headaches and pain from poor posture or injury with evidence-based physiotherapy at PainFix.",
    intro: [
      "Neck pain often results from poor posture, prolonged screen use or muscle strain. It can cause stiffness, headaches and limited movement.",
      "Physiotherapy is highly effective at relieving neck pain by treating its root cause and correcting the habits that trigger it.",
    ],
    symptoms: [
      "Stiffness and reduced neck movement",
      "Aching or sharp neck pain",
      "Headaches starting at the base of the skull",
      "Pain radiating to the shoulders",
      "Muscle tightness",
    ],
    causes: [
      "Poor posture and forward head position",
      "Prolonged screen or phone use",
      "Muscle strain",
      "Sleeping in awkward positions",
      "Whiplash or injury",
    ],
    riskFactors: [
      "Desk-based work",
      "Frequent device use",
      "Stress and tension",
      "Previous neck injury",
      "Poor sleep posture",
    ],
    whenToSee: [
      "Persistent pain beyond a few days",
      "Pain spreading to the arm or hand",
      "Numbness or tingling",
      "Recurring headaches",
      "Reduced ability to turn the head",
    ],
    howWeTreat: [
      "Manual therapy and mobilization",
      "Posture correction and ergonomic advice",
      "Targeted neck and shoulder exercises",
      "Electrotherapy for pain relief",
      "Guidance to prevent recurrence",
    ],
    recovery:
      "Neck pain often improves within a few sessions, with lasting relief when posture and strength are addressed together.",
    faqs: [
      {
        q: "Can my phone cause neck pain?",
        a: "Yes — prolonged looking down ('text neck') is a very common cause we help correct.",
      },
      {
        q: "Will the pain come back?",
        a: "With posture correction and strengthening, most patients avoid recurring neck pain.",
      },
    ],
    relatedServices: ["manual-therapy", "posture-ergonomic-assessment", "pain-management"],
  },
  {
    slug: "sciatica",
    title: "Sciatica",
    summary: "Calm nerve pain radiating from the lower back down into the leg.",
    icon: "⚡",
    metaTitle: "Sciatica Treatment in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Sciatica treatment in Multan. Relieve nerve pain radiating from the back into the leg with targeted, evidence-based physiotherapy at PainFix.",
    intro: [
      "Sciatica is pain that travels along the sciatic nerve — from the lower back through the buttock and down the leg. It is usually caused by irritation or compression of the nerve.",
      "Physiotherapy can help manage sciatica symptoms, improve movement tolerance and rebuild strength. The plan depends on the likely pain source, neurological findings and how symptoms respond to movement.",
    ],
    symptoms: [
      "Pain radiating from the back into the leg",
      "Burning or shooting sensation",
      "Numbness or tingling in the leg or foot",
      "Weakness in the affected leg",
      "Pain worsened by sitting",
    ],
    causes: [
      "Herniated or bulging disc",
      "Spinal narrowing (stenosis)",
      "Piriformis muscle tightness",
      "Poor posture",
      "Prolonged sitting",
    ],
    riskFactors: [
      "Sedentary lifestyle",
      "Heavy lifting",
      "Being overweight",
      "Age-related disc changes",
      "Previous back problems",
    ],
    whenToSee: [
      "Leg pain lasting more than a week",
      "Numbness or weakness in the leg",
      "Pain that limits walking or sitting",
      "Symptoms worsening over time",
      "Difficulty with daily activities",
    ],
    howWeTreat: [
      "Assessment to locate the source of irritation",
      "Appropriate manual techniques, when indicated, to support symptom relief and movement tolerance",
      "Nerve mobility and stretching exercises",
      "Core and back strengthening",
      "Posture and activity modification",
    ],
    recovery:
      "Recovery varies with the cause, symptom duration and neurological involvement. Progress is reviewed using pain, function and neurological findings, with medical referral if neurological deficits progress.",
    faqs: [
      {
        q: "Is surgery needed for sciatica?",
        a: "Most cases resolve with physiotherapy and rarely require surgery.",
      },
      {
        q: "Should I keep moving?",
        a: "Yes — guided, gentle movement usually helps more than rest.",
      },
    ],
    relatedServices: ["manual-therapy", "exercise-therapy", "pain-management"],
  },
  {
    slug: "frozen-shoulder",
    title: "Frozen Shoulder",
    summary: "Restore movement and reduce the stiffness of a frozen shoulder.",
    icon: "💪",
    metaTitle: "Frozen Shoulder in Multan | PainFix Physiotherapy",
    metaDescription:
      "Frozen shoulder treatment in Multan. Restore shoulder movement and relieve stiffness and pain with expert physiotherapy at PainFix.",
    intro: [
      "Frozen shoulder (adhesive capsulitis) causes pain and progressive stiffness that limits shoulder movement, often making daily tasks difficult.",
      "Physiotherapy is central to recovery — reducing pain and gradually restoring the shoulder's range of motion and strength.",
    ],
    symptoms: [
      "Gradual loss of shoulder movement",
      "Stiffness that worsens over time",
      "Pain, especially at night",
      "Difficulty reaching or dressing",
      "Reduced strength",
    ],
    causes: [
      "Inflammation of the shoulder capsule",
      "Prolonged immobility",
      "After injury or surgery",
      "Unknown (idiopathic)",
      "Diabetes-related changes",
    ],
    riskFactors: [
      "Diabetes",
      "Age 40–60",
      "Shoulder injury or surgery",
      "Prolonged immobilisation",
      "Thyroid disorders",
    ],
    whenToSee: [
      "Increasing shoulder stiffness",
      "Pain disturbing sleep",
      "Difficulty with overhead tasks",
      "Movement not improving",
      "Loss of function",
    ],
    howWeTreat: [
      "Pain relief with manual therapy and electrotherapy",
      "Gentle mobilization to restore movement",
      "Progressive stretching and strengthening",
      "Home exercise programme",
      "Guidance through each recovery stage",
    ],
    recovery:
      "Frozen shoulder recovers in stages; consistent physiotherapy shortens the process and restores function.",
    faqs: [
      {
        q: "How long does frozen shoulder last?",
        a: "It varies, but physiotherapy speeds recovery and reduces pain at every stage.",
      },
      {
        q: "Can I prevent stiffness?",
        a: "Early movement and a guided exercise programme help prevent worsening stiffness.",
      },
    ],
    relatedServices: ["manual-therapy", "exercise-therapy", "electrotherapy"],
  },
  {
    slug: "knee-pain",
    title: "Knee Pain",
    summary: "Rebuild strength and mobility after injury, arthritis or overuse.",
    icon: "🦵",
    metaTitle: "Knee Pain Treatment in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Knee pain and knee arthritis treatment in Multan. Physiotherapy for osteoarthritis, stiffness and mobility limits, with an individual assessment at PainFix.",
    intro: [
      "Knee pain can result from injury, overuse, arthritis or muscle imbalance, and it can significantly affect walking, stairs and daily activities.",
      "Physiotherapy relieves knee pain and restores strength, stability and confident movement.",
    ],
    symptoms: [
      "Pain during walking or stairs",
      "Swelling or stiffness",
      "Instability or giving way",
      "Reduced range of motion",
      "Difficulty kneeling or squatting",
    ],
    causes: [
      "Ligament or cartilage injury",
      "Osteoarthritis",
      "Overuse and repetitive strain",
      "Muscle weakness or imbalance",
      "Poor movement mechanics",
    ],
    riskFactors: [
      "Being overweight",
      "Sports and high impact activity",
      "Previous knee injury",
      "Age-related wear",
      "Weak thigh muscles",
    ],
    whenToSee: [
      "Persistent pain or swelling",
      "Instability while walking",
      "Reduced movement",
      "Pain limiting daily activity",
      "Difficulty bearing weight",
    ],
    howWeTreat: [
      "Assessment of the knee and movement patterns",
      "Manual therapy to reduce pain and stiffness",
      "Strengthening for the thigh and hip muscles",
      "Balance and functional training",
      "Load and activity guidance",
    ],
    recovery:
      "With targeted strengthening and treatment, most patients see steady improvement over several weeks.",
    faqs: [
      {
        q: "Is exercise safe with knee pain?",
        a: "Yes — the right exercises reduce pain and strengthen the knee. We guide you safely.",
      },
      {
        q: "Can physiotherapy help arthritis knees?",
        a: "Yes, it is one of the most effective ways to manage knee osteoarthritis.",
      },
    ],
    relatedServices: ["exercise-therapy", "manual-therapy", "pain-management"],
  },
  {
    slug: "osteoarthritis",
    title: "Osteoarthritis",
    summary: "Reduce joint pain and stiffness and stay active for longer.",
    icon: "🦴",
    metaTitle: "Osteoarthritis Treatment in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Arthritis physiotherapy in Multan for joint pain, stiffness and reduced mobility. Improve movement and daily function with evidence-based care at PainFix.",
    intro: [
      "Osteoarthritis is a common condition where joint cartilage wears down, causing pain, stiffness and reduced movement — most often in the knees, hips and hands.",
      "Physiotherapy is a proven, first-line treatment that reduces pain and keeps you active and independent.",
    ],
    symptoms: [
      "Joint pain and stiffness",
      "Stiffness after rest",
      "Reduced range of motion",
      "Swelling around the joint",
      "Weakness and reduced function",
    ],
    causes: [
      "Age-related cartilage wear",
      "Previous joint injury",
      "Joint overload",
      "Genetic factors",
      "Muscle weakness",
    ],
    riskFactors: [
      "Older age",
      "Being overweight",
      "Previous joint injury",
      "Repetitive joint stress",
      "Family history",
    ],
    whenToSee: [
      "Ongoing joint pain and stiffness",
      "Difficulty with daily activities",
      "Reduced mobility",
      "Pain affecting sleep",
      "Loss of independence",
    ],
    howWeTreat: [
      "Personalized exercise to strengthen the joint",
      "Manual therapy to improve movement",
      "Pain-relief modalities",
      "Weight and activity guidance",
      "Education for long-term self-management",
    ],
    recovery:
      "Osteoarthritis is managed rather than cured, and physiotherapy significantly reduces pain and improves function long-term.",
    faqs: [
      {
        q: "Will exercise damage my joints?",
        a: "No — appropriate exercise protects joints and reduces arthritis pain.",
      },
      {
        q: "Can I avoid surgery?",
        a: "Many people manage well with physiotherapy and delay or avoid surgery.",
      },
    ],
    relatedServices: ["exercise-therapy", "pain-management", "manual-therapy"],
  },
  {
    slug: "plantar-fasciitis",
    title: "Plantar Fasciitis",
    summary: "Assessment and rehabilitation for persistent heel pain and painful first steps.",
    icon: "🦶",
    metaTitle: "Plantar Fasciitis in Multan | PainFix Physiotherapy",
    metaDescription:
      "Heel pain and plantar fasciitis treatment in Multan. Get an assessment-led plan for load management, foot strength and walking at PainFix.",
    intro: [
      "Plantar fasciitis, often described more accurately as plantar fasciopathy, is a common cause of pain around the underside of the heel. The plantar fascia helps support the foot during standing and walking. Symptoms often feel strongest during the first steps after sleep or rest, then may return after prolonged standing, walking or running.",
      "Not every case of heel pain is plantar fasciopathy. Assessment considers the location and behaviour of symptoms, recent changes in activity, foot and ankle movement, strength and walking tolerance. Other causes, such as a heel fat-pad problem, calcaneal stress injury or nerve irritation, may need a different approach.",
    ],
    symptoms: [
      "Pain under or around the inside of the heel, sometimes extending into the arch",
      "Pain during the first steps after waking or sitting",
      "Symptoms that ease after a little movement but build again with prolonged loading",
      "Tenderness where the plantar fascia attaches near the heel",
      "Pain that limits walking, standing, running or work tasks",
    ],
    causes: [
      "A mismatch between foot loading and the capacity of the plantar fascia and surrounding tissues",
      "A sudden increase in walking, running, standing time or training intensity",
      "Reduced calf or foot muscle capacity and limited ankle dorsiflexion in some people",
      "Repeated high loading with insufficient recovery",
      "Multiple interacting factors rather than one universal cause",
    ],
    riskFactors: [
      "Occupations involving prolonged standing or walking",
      "A recent increase in running, walking or other weight-bearing activity",
      "Reduced calf strength or ankle mobility",
      "Higher body mass, which may increase cumulative loading",
      "Previous episodes of plantar heel pain",
    ],
    whenToSee: [
      "Heel pain that persists, recurs or is not settling after sensible load adjustment",
      "Pain that changes your walking pattern or limits work and daily activities",
      "Symptoms following a substantial increase in running, walking or standing",
      "Heel pain with numbness, tingling, burning or altered sensation",
      "Pain that is severe, unexplained, present at rest or worsening despite reduced loading",
    ],
    howWeTreat: [
      "Assessment of symptom pattern, foot and ankle mobility, calf and foot strength, walking tolerance and relevant differential diagnoses",
      "Education and temporary load modification while maintaining tolerable daily movement",
      "Plantar-fascia-specific and calf stretching when examination indicates they are appropriate",
      "Progressive calf and intrinsic foot-muscle strengthening, advanced according to irritability and function",
      "Taping or footwear/orthotic advice as short-term adjuncts when they improve comfort; supports are not a stand-alone cure",
      "Manual therapy may be used as an adjunct for short-term symptom or mobility goals, alongside progressive loading and reassessment",
    ],
    recovery:
      "Recovery varies with symptom duration, loading demands, health factors and response to progressive rehabilitation. Improvement is usually gradual rather than guaranteed within a fixed number of weeks. We monitor first-step pain, walking and standing tolerance, strength and activity response, then adjust loading accordingly.",
    urgentWarning:
      "Seek prompt medical assessment if heel pain follows a significant injury and you cannot bear weight, or if the foot is markedly red, hot or swollen, especially with fever or an open wound. Severe unexplained pain at rest or rapidly worsening numbness also needs medical review.",
    faqs: [
      {
        q: "Is plantar fasciitis always caused by inflammation?",
        a: "No. The term plantar fasciitis is widely used, but persistent cases are often described as plantar fasciopathy because tissue overload and degenerative changes may be more relevant than ongoing inflammation alone.",
      },
      {
        q: "Do I need special insoles?",
        a: "Not everyone does. Supportive footwear or a temporary prefabricated insert may help some people manage symptoms, but it should complement load management and progressive strengthening rather than replace them.",
      },
      {
        q: "Should I stop walking or running?",
        a: "Complete rest is not usually necessary. Temporarily reduce or modify the activities that cause a substantial flare, keep tolerable movement, and build loading back progressively based on your response.",
      },
      {
        q: "How long does plantar fasciitis take to improve?",
        a: "There is no reliable fixed timeline. Symptoms may take several weeks or longer to settle, particularly when they have been present for months or daily loading remains high. Progress is judged by function and symptom response.",
      },
      {
        q: "Can physiotherapy help heel pain?",
        a: "A tailored programme can help when plantar fasciopathy is the likely diagnosis. If the examination suggests another cause of heel pain, the plan or referral pathway may be different.",
      },
    ],
    relatedServices: ["exercise-therapy", "manual-therapy"],
  },
  {
    slug: "sports-injuries",
    title: "Sports Injuries",
    summary: "Recover safely and return to your sport stronger than before.",
    icon: "🏅",
    metaTitle: "Sports Injury Treatment in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Sports injury physiotherapy in Multan for sprains and muscle strains. Rebuild strength and function with graded rehabilitation at PainFix.",
    intro: [
      "Sports injuries range from sprains and strains to ligament and muscle tears. Prompt, structured rehabilitation is key to a safe and complete return to activity.",
      "We combine hands-on treatment with progressive, sport-specific rehabilitation to get you back to peak performance.",
    ],
    symptoms: [
      "Pain during or after activity",
      "Swelling and bruising",
      "Reduced strength or range",
      "Instability",
      "Difficulty returning to sport",
    ],
    causes: [
      "Sudden trauma or impact",
      "Overuse and repetitive strain",
      "Inadequate warm-up",
      "Muscle imbalance",
      "Fatigue and overtraining",
    ],
    riskFactors: [
      "Frequent sport participation",
      "Poor conditioning",
      "Previous injury",
      "Inadequate recovery",
      "Improper technique",
    ],
    whenToSee: [
      "Pain that limits activity",
      "Swelling or instability",
      "Slow or stalled recovery",
      "Recurring injuries",
      "Reduced performance",
    ],
    howWeTreat: [
      "Accurate injury assessment",
      "Pain and swelling management",
      "Progressive strengthening",
      "Sport-specific rehabilitation",
      "Return-to-sport testing",
    ],
    recovery:
      "Recovery depends on the injury, but a structured programme ensures a safe, confident return to sport.",
    faqs: [
      {
        q: "When can I play again?",
        a: "We use objective criteria to ensure your return is safe and reduces re-injury risk.",
      },
      {
        q: "Do you help prevent injuries?",
        a: "Yes — prevention and conditioning are part of every plan.",
      },
    ],
    relatedServices: ["sports-rehabilitation", "exercise-therapy", "manual-therapy"],
  },
  {
    slug: "stroke-rehabilitation",
    title: "Stroke Rehabilitation",
    summary: "Regain movement, strength and independence after a stroke.",
    icon: "🧠",
    metaTitle: "Stroke Rehabilitation in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Stroke rehabilitation in Multan. Regain movement, balance and independence after stroke with specialised neuro-physiotherapy at PainFix.",
    intro: [
      "After a stroke, physiotherapy helps rebuild movement, balance, coordination and independence. Early and consistent rehabilitation gives the best outcomes.",
      "Our neuro-focused programmes retrain the body through task-specific practice, strengthening and balance training — in clinic or at home.",
    ],
    symptoms: [
      "Weakness on one side",
      "Balance and walking difficulty",
      "Loss of coordination",
      "Muscle tightness",
      "Reduced hand or arm function",
    ],
    causes: [
      "Interrupted blood supply to the brain",
      "Ischaemic stroke",
      "Haemorrhagic stroke",
      "Transient ischaemic attack (TIA)",
    ],
    riskFactors: [
      "High blood pressure",
      "Diabetes",
      "Smoking",
      "High cholesterol",
      "Previous stroke or heart disease",
    ],
    whenToSee: [
      "As soon as medically stable",
      "Difficulty moving or walking",
      "Balance problems",
      "Loss of independence",
      "Muscle stiffness",
    ],
    howWeTreat: [
      "Detailed neurological assessment",
      "Task-specific movement retraining",
      "Balance and gait training",
      "Strengthening and mobility work",
      "Independence and daily-activity training",
    ],
    recovery:
      "Recovery is gradual and individual; consistent rehabilitation over months achieves the greatest gains.",
    faqs: [
      {
        q: "When should stroke rehab start?",
        a: "As early as it is safe — early rehabilitation improves recovery.",
      },
      {
        q: "Can it be done at home?",
        a: "Yes, we provide home-based neuro rehabilitation for patients who cannot travel.",
      },
    ],
    relatedServices: ["stroke-rehabilitation", "home-physiotherapy", "exercise-therapy"],
  },
  {
    slug: "cervical-radiculopathy",
    title: "Cervical Radiculopathy",
    summary: "Settle nerve pain, tingling and weakness spreading from the neck into the arm.",
    icon: "⚡",
    metaTitle: "Cervical Radiculopathy Treatment in Multan | PainFix",
    metaDescription:
      "Cervical radiculopathy treatment in Multan. Relieve pinched-nerve pain radiating from the neck into the arm with expert physiotherapy at PainFix.",
    intro: [
      "Cervical radiculopathy occurs when a nerve in the neck is compressed or irritated, causing pain, numbness or weakness that radiates into the shoulder, arm or hand.",
      "Physiotherapy relieves nerve pressure, reduces symptoms and restores neck and arm function.",
    ],
    symptoms: [
      "Pain radiating into the arm",
      "Numbness or tingling",
      "Arm or hand weakness",
      "Neck stiffness",
      "Pain worsened by neck movement",
    ],
    causes: [
      "Disc herniation",
      "Age-related spinal changes",
      "Bony narrowing of nerve openings",
      "Poor posture",
      "Neck injury",
    ],
    riskFactors: [
      "Desk-based work",
      "Poor posture",
      "Age-related changes",
      "Previous neck injury",
      "Repetitive strain",
    ],
    whenToSee: [
      "Arm pain, numbness or tingling",
      "Weakness in the arm or hand",
      "Symptoms not improving",
      "Pain affecting sleep or work",
      "Worsening neurological signs",
    ],
    howWeTreat: [
      "Assessment to identify the affected nerve",
      "Manual therapy to reduce compression",
      "Nerve mobility exercises",
      "Postural correction and strengthening",
      "Pain-relief modalities",
    ],
    recovery:
      "Most cases improve with physiotherapy over several weeks, avoiding the need for surgery.",
    faqs: [
      {
        q: "Is surgery necessary?",
        a: "Most patients recover well with physiotherapy without needing surgery.",
      },
      {
        q: "Why does my arm feel numb?",
        a: "Nerve irritation in the neck can refer symptoms into the arm; treatment relieves the pressure.",
      },
    ],
    relatedServices: ["manual-therapy", "posture-ergonomic-assessment", "pain-management"],
  },
  {
    slug: "balance-disorders",
    title: "Balance Disorders",
    summary: "Improve stability, reduce dizziness and lower your risk of falls.",
    icon: "🌀",
    metaTitle: "Balance Disorders in Multan | PainFix Physio",
    metaDescription:
      "Balance and dizziness physiotherapy in Multan. Improve stability, reduce fall risk and regain confidence with targeted balance rehabilitation at PainFix.",
    intro: [
      "Balance disorders cause unsteadiness, dizziness and an increased risk of falls, affecting confidence and independence — especially in older adults and after neurological conditions.",
      "Physiotherapy improves balance, strength and stability, helping you move safely and confidently again.",
    ],
    symptoms: [
      "Unsteadiness or dizziness",
      "Frequent stumbling or falls",
      "Difficulty walking on uneven ground",
      "Fear of falling",
      "Reduced confidence in movement",
    ],
    causes: [
      "Inner ear (vestibular) problems",
      "Muscle weakness",
      "Neurological conditions",
      "Age-related decline",
      "Medication side effects",
    ],
    riskFactors: [
      "Older age",
      "Previous falls",
      "Neurological conditions",
      "Muscle weakness",
      "Reduced activity",
    ],
    whenToSee: [
      "Frequent unsteadiness or falls",
      "Dizziness affecting daily life",
      "Fear of falling",
      "Difficulty walking safely",
      "Loss of confidence in movement",
    ],
    howWeTreat: [
      "Balance and fall-risk assessment",
      "Targeted balance training",
      "Strength and mobility exercises",
      "Vestibular rehabilitation where relevant",
      "Home safety and confidence building",
    ],
    recovery:
      "With consistent balance training, most patients gain noticeable stability and confidence within weeks.",
    faqs: [
      {
        q: "Can balance be improved at any age?",
        a: "Yes — targeted training improves balance and reduces fall risk at any age.",
      },
      {
        q: "Do you offer home visits for this?",
        a: "Yes, balance rehabilitation is available at home for patients who cannot travel.",
      },
    ],
    relatedServices: ["exercise-therapy", "home-physiotherapy", "stroke-rehabilitation"],
  },
  {
    slug: "post-surgical-rehabilitation",
    title: "Post Surgical Rehabilitation",
    summary: "Restore strength, movement and function safely after surgery.",
    icon: "🩹",
    metaTitle: "Post-Surgical Rehab in Multan | PainFix Physio",
    metaDescription:
      "Post-surgical rehabilitation in Multan. Recover strength, movement and function after surgery with safe, guided physiotherapy at PainFix.",
    intro: [
      "Rehabilitation after surgery restores strength, movement and function while protecting the healing tissue. A structured programme helps you recover fully and avoid complications.",
      "We progress your recovery in stages, aligned with your surgeon's protocol and your individual progress.",
    ],
    symptoms: [
      "Pain and swelling after surgery",
      "Stiffness and reduced movement",
      "Muscle weakness",
      "Difficulty with daily activities",
      "Reduced confidence in movement",
    ],
    causes: [
      "Tissue trauma from surgery",
      "Immobilisation during healing",
      "Protective muscle inhibition",
      "Scar tissue formation",
    ],
    riskFactors: [
      "Prolonged immobility",
      "Delayed rehabilitation",
      "Poor pre-surgery conditioning",
      "Complex procedures",
    ],
    whenToSee: [
      "As advised by your surgeon",
      "Persistent stiffness or weakness",
      "Difficulty regaining movement",
      "Slow recovery",
      "Trouble returning to activity",
    ],
    howWeTreat: [
      "Staged, surgeon-aligned rehabilitation",
      "Pain and swelling management",
      "Range-of-motion restoration",
      "Progressive strengthening",
      "Return-to-function training",
    ],
    recovery:
      "Recovery timelines vary by procedure; we set clear milestones and progress you safely at each stage.",
    faqs: [
      {
        q: "When should I start rehab after surgery?",
        a: "Often within days, guided by your surgeon. Early, safe movement improves outcomes.",
      },
      {
        q: "Can you visit me at home after surgery?",
        a: "Yes — home physiotherapy is ideal in the early stages after surgery.",
      },
    ],
    relatedServices: ["post-surgical-rehabilitation", "exercise-therapy", "home-physiotherapy"],
  },

  {
    slug: "slipped-disc",
    title: "Slipped Disc (Herniated Disc)",
    summary: "Understand disc-related back or leg pain and get an assessment-led recovery plan.",
    icon: "🦴",
    metaTitle: "Slipped Disc Treatment in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Slipped disc, disc bulge and herniated disc physiotherapy in Multan. Assessment-led care for back pain, sciatica and movement limitations at PainFix.",
    intro: [
      "A slipped disc, more accurately called a herniated or prolapsed disc, occurs when disc material extends beyond its usual boundary. It may irritate a nearby nerve, but a scan finding does not automatically explain a person's pain or mean that surgery is needed.",
      "At PainFix in Shalimar Colony, Multan, assessment focuses on your symptoms, neurological function, movement tolerance and daily limitations. Treatment is selected according to the clinical findings rather than the scan label alone.",
    ],
    symptoms: [
      "Lower-back or neck pain, sometimes with pain into an arm or leg",
      "Tingling, pins and needles or altered sensation",
      "Pain aggravated by certain positions or activities",
      "Muscle weakness in an affected limb",
      "Reduced tolerance for sitting, walking, bending or lifting",
    ],
    causes: [
      "Age-related changes in disc structure",
      "Repeated or high-load spinal stress",
      "A lifting or bending episode that provokes symptoms",
      "A combination of individual, occupational and lifestyle factors",
    ],
    riskFactors: [
      "Previous episodes of back or neck pain",
      "Repeated heavy lifting or awkward loading",
      "Smoking",
      "Low general physical activity",
      "Age-related disc changes",
    ],
    whenToSee: [
      "Persistent or worsening back/neck pain with arm or leg symptoms",
      "New numbness, tingling or measurable limb weakness",
      "Symptoms limiting walking, sleep, work or daily activities",
      "Pain following significant trauma or accompanied by fever or unexplained illness",
      "Seek emergency medical assessment for new bladder or bowel dysfunction, saddle-area numbness, or rapidly progressive leg weakness",
    ],
    howWeTreat: [
      "Neurological and musculoskeletal assessment, including strength, sensation, reflexes and relevant nerve-tension testing",
      "Positioning and graded movement selected around symptom response and directional preference",
      "Appropriate manual therapy as an adjunct when examination supports it",
      "Progressive trunk, hip and limb strengthening with graded return to activity",
      "Education on lifting, pacing and self-management; referral when red flags or progressive neurological signs are present",
    ],
    recovery:
      "Recovery varies with symptom severity, neurological involvement and activity demands. Many people improve without surgery, but persistent or progressive neurological deficits need timely medical review. Progress is monitored by pain, function and neurological findings—not imaging alone.",
    urgentWarning:
      "Emergency warning: new difficulty passing urine, loss of bladder or bowel control, numbness around the groin/saddle area, or rapidly worsening leg weakness requires urgent emergency assessment. Do not wait for a routine physiotherapy appointment.",
    faqs: [
      {
        q: "Does every slipped disc need surgery?",
        a: "No. Many people improve with appropriate conservative care. Surgery is considered by a specialist when symptoms, neurological findings and response to treatment justify it.",
      },
      {
        q: "Does an MRI prove that the disc is causing my pain?",
        a: "Not by itself. Disc changes can be present in people without symptoms, so scan findings must be interpreted alongside the history and physical examination.",
      },
      {
        q: "Can physiotherapy help a herniated disc?",
        a: "Physiotherapy can help many people manage symptoms and restore function through education, graded movement and progressive exercise. The programme must be adapted if neurological signs are present.",
      },
    ],
    relatedServices: [
      "manual-therapy",
      "exercise-therapy",
      "pain-management",
      "home-physiotherapy",
    ],
  },
  {
    slug: "shoulder-pain",
    title: "Shoulder Pain",
    summary: "Assessment and rehabilitation for painful or restricted shoulder movement.",
    icon: "💪",
    metaTitle: "Shoulder Pain Treatment in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Shoulder pain physiotherapy in Multan for painful movement, rotator cuff symptoms and stiffness. Request an individual assessment at PainFix.",
    intro: [
      "Shoulder pain can arise from several structures and conditions, including rotator cuff-related pain, tendon irritation, joint stiffness, instability or referred pain from the neck. Pain during overhead activity does not identify one diagnosis on its own.",
      "PainFix provides assessment-led shoulder rehabilitation in Multan. The examination considers pain behaviour, active and passive movement, strength, neck contribution and the activities you need to regain.",
    ],
    symptoms: [
      "Pain when reaching overhead or behind the back",
      "Discomfort when lying on the affected shoulder",
      "Pain or weakness during lifting and carrying",
      "Reduced shoulder range of motion",
      "Difficulty dressing, grooming or reaching shelves",
    ],
    causes: [
      "Rotator cuff-related shoulder pain",
      "Tendon or bursal irritation",
      "Adhesive capsulitis (frozen shoulder)",
      "Shoulder instability or previous injury",
      "Referred pain from the cervical spine",
    ],
    riskFactors: [
      "Repeated overhead work or sport",
      "Sudden increase in shoulder loading",
      "Previous shoulder injury",
      "Diabetes and other factors associated with frozen shoulder",
      "Reduced shoulder strength or conditioning",
    ],
    whenToSee: [
      "Pain that persists, recurs or limits daily tasks",
      "Progressive loss of shoulder movement",
      "New weakness after an injury or sudden painful event",
      "Pain accompanied by fever, redness or marked swelling",
      "Urgent medical assessment for deformity after trauma, suspected dislocation, chest pain or breathing difficulty",
    ],
    howWeTreat: [
      "Assessment of active and passive range, resisted strength, functional tasks and cervical contribution",
      "Manual therapy when indicated to address pain or mobility restrictions",
      "Progressive rotator cuff and scapular strengthening matched to irritability",
      "Graded exposure to reaching, lifting and sport-specific tasks",
      "Home exercise, load modification and measurable reassessment",
    ],
    recovery:
      "Recovery depends on the underlying cause, symptom irritability and how long movement has been limited. Rotator cuff-related pain often responds to progressive exercise, while frozen shoulder usually follows a longer, variable course. Treatment is adjusted to the diagnosis and response.",
    faqs: [
      {
        q: "Is all shoulder pain caused by frozen shoulder?",
        a: "No. Rotator cuff-related pain, tendon disorders, instability, joint problems and neck-related pain can produce similar symptoms. Examination helps distinguish them.",
      },
      {
        q: "Should I stop using my painful shoulder?",
        a: "Complete rest is rarely the long-term answer. Activity is modified to a tolerable level, then progressively restored according to symptoms and function.",
      },
      {
        q: "Can exercise make shoulder pain worse?",
        a: "An exercise that is too heavy or poorly dosed can flare symptoms. A graded programme starts at a tolerable level and progresses using your response.",
      },
    ],
    relatedServices: [
      "manual-therapy",
      "exercise-therapy",
      "pain-management",
      "posture-ergonomic-assessment",
    ],
  },
];

export const conditionMap = Object.fromEntries(conditions.map((c) => [c.slug, c]));

export function getCondition(slug: string): Condition | undefined {
  return conditionMap[slug];
}
