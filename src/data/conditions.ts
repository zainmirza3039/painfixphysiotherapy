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
      "Back pain and kamar dard assessment in Multan. Causes, warning signs and physiotherapy options at PainFix, guided by your symptoms and function.",
    intro: [
      "Lower back pain can arise from several interacting factors, including muscle or connective-tissue strain, joint or disc-related pain, nerve irritation and changes in activity or load. Symptoms alone do not identify one exact structure.",
      "Most episodes do not indicate serious spinal damage. Physiotherapy can help when the assessment supports it by improving confidence with movement, restoring activity and building strength. The plan should be based on symptoms, function, relevant medical history and examination findings.",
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
      "A sudden increase or repeated change in physical load",
      "Disc-related or nerve-related conditions in some people",
      "Repetitive lifting or work demands that exceed current capacity",
      "Less common medical causes that require appropriate screening",
    ],
    riskFactors: [
      "Sedentary lifestyle",
      "Being overweight",
      "Occupations involving lifting or sitting",
      "Age-related changes",
      "Previous back injury",
    ],
    whenToSee: [
      "Seek emergency assessment for new loss of bladder or bowel control, difficulty passing urine with saddle-area numbness, or rapidly progressive leg weakness.",
      "Seek prompt medical review for severe pain after significant trauma, fever or systemic illness, a history of cancer, unexplained weight loss, or persistent night pain that is not changing with position.",
      "Arrange a clinical assessment if pain is worsening, recurrent, radiates into a leg, causes numbness or weakness, or limits walking, sleep or work.",
      "An MRI is not routinely needed for uncomplicated low back pain; imaging decisions depend on red flags, neurological findings and whether results would change management.",
    ],
    howWeTreat: [
      "Detailed assessment to identify the cause",
      "Education and advice to remain active within tolerable limits",
      "Manual therapy, when appropriate, as an adjunct to active rehabilitation",
      "Progressive trunk, hip and lower-limb strengthening",
      "Graded return to lifting, work and daily activities",
    ],
    recovery:
      "Recovery time varies with the cause, symptom duration, health factors, work demands and starting function. Many uncomplicated episodes improve over time, but no fixed number of sessions or weeks can be guaranteed. Progress is reviewed using pain behaviour, activity tolerance, strength and meaningful functional goals.",
    urgentWarning:
      "Seek emergency medical assessment for new bladder or bowel dysfunction, urinary retention with saddle-area numbness, or rapidly progressive leg weakness. Seek prompt medical review for significant trauma, fever/systemic illness, cancer history, unexplained weight loss or severe persistent night pain.",
    faqs: [
      {
        q: "Which exercises are best for lower back pain?",
        a: "There is no single best exercise for everyone. Walking, gentle mobility and progressive trunk, hip and lower-limb strengthening may be useful. Select movements according to symptom response, goals and examination findings; stop and seek advice if new neurological symptoms appear.",
      },
      {
        q: "Should I rest or keep moving with back pain?",
        a: "Unless a clinician has advised otherwise, continue tolerable daily activity and use short periods of rest when needed. Prolonged bed rest is generally not recommended.",
      },
      {
        q: "Do I need an MRI for lower back pain?",
        a: "Most uncomplicated low back pain does not require immediate imaging. A clinician considers imaging when red flags, significant or progressive neurological deficits, or a result likely to change treatment are present.",
      },
      {
        q: "Can physiotherapy help a slipped or bulging disc?",
        a: "Physiotherapy may help manage symptoms and restore function in many people with disc-related pain. The plan depends on neurological findings and symptom response; progressive weakness or emergency warning signs require medical assessment.",
      },
      {
        q: "When is back pain an emergency?",
        a: "New bladder or bowel control changes, inability to pass urine with saddle numbness, or rapidly progressive leg weakness require emergency medical assessment.",
      },
    ],
    relatedServices: ["manual-therapy", "exercise-therapy", "pain-management", "acupuncture"],
  },
  {
    slug: "neck-pain",
    title: "Neck Pain",
    summary: "Ease stiffness, headaches and pain caused by posture, strain or injury.",
    icon: "🦴",
    metaTitle: "Neck Pain Treatment in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Neck pain and gardan dard assessment in Multan. Explore possible causes, arm-symptom warning signs and individualised physiotherapy at PainFix.",
    intro: [
      "Neck pain can be associated with muscle or joint irritation, sustained or unfamiliar loading, injury, headache disorders or cervical nerve-root involvement. Screen use may influence symptoms, but posture alone is rarely a complete explanation.",
      "Physiotherapy may help improve movement, strength, activity tolerance and self-management. The approach depends on symptom behaviour, medical history and examination, including a neurological screen when arm symptoms are present.",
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
      "Seek emergency medical assessment for neck pain after major trauma, new difficulty walking, loss of hand coordination with rapidly worsening neurological symptoms, or new bladder/bowel dysfunction.",
      "Seek prompt medical review for progressive arm or hand weakness, new widespread numbness, fever with severe neck stiffness, severe unusual headache, unexplained weight loss or a history of cancer.",
      "Arrange assessment for persistent pain, pain radiating into the arm, pins and needles, numbness, weakness, recurring headaches or reduced ability to perform daily tasks.",
      "Do not assume that every arm symptom is caused by a cervical disc; shoulder, peripheral nerve and other conditions can produce overlapping symptoms.",
    ],
    howWeTreat: [
      "Assessment of neck movement, shoulder function and neurological signs when indicated",
      "Manual therapy, when suitable, as an adjunct to exercise and self-management",
      "Progressive deep neck-flexor and shoulder-girdle strengthening",
      "Graded movement and activity modification",
      "Advice on symptom monitoring and when medical review is needed",
    ],
    recovery:
      "Recovery depends on the underlying presentation, symptom duration, neurological involvement and daily demands. Some episodes settle over time, while persistent or nerve-related symptoms may need a longer, monitored plan. No fixed number of sessions can be promised; progress is measured through pain, movement, strength and function.",
    urgentWarning:
      "Seek urgent medical assessment after major trauma, with progressive arm or leg weakness, new hand clumsiness or gait disturbance, fever with severe neck stiffness, or new bladder/bowel dysfunction. Sudden severe unusual headache or neurological symptoms also require emergency assessment.",
    faqs: [
      {
        q: "Can a cervical disc bulge be treated with physiotherapy?",
        a: "Physiotherapy can help some people with symptoms associated with cervical disc changes by supporting movement, strength and function. A scan finding alone does not determine treatment; symptoms and neurological examination matter.",
      },
      {
        q: "Does neck pain always come from poor posture?",
        a: "No. Neck pain can have several contributors, including load, muscle and joint sensitivity, injury, headache disorders and nerve-root irritation. Posture is only one possible factor.",
      },
      {
        q: "What exercises may help neck pain?",
        a: "Depending on the assessment, options may include comfortable cervical movement, deep neck-flexor training and shoulder-girdle strengthening. Avoid forcing end range or continuing an exercise that causes dizziness or spreading arm symptoms.",
      },
      {
        q: "Can a cervical disc problem cause arm numbness or weakness?",
        a: "Cervical nerve-root irritation can cause pain, tingling, numbness or weakness in an arm. Progressive weakness, hand clumsiness or walking/balance changes need prompt medical assessment.",
      },
      {
        q: "When should neck pain be assessed urgently?",
        a: "Major trauma, progressive neurological deficit, new gait disturbance, fever with severe neck stiffness or new bladder/bowel dysfunction warrants urgent medical assessment.",
      },
    ],
    relatedServices: [
      "manual-therapy",
      "posture-ergonomic-assessment",
      "pain-management",
      "acupuncture",
    ],
  },
  {
    slug: "sciatica",
    title: "Sciatica",
    summary: "Calm nerve pain radiating from the lower back down into the leg.",
    icon: "⚡",
    metaTitle: "Sciatica Treatment in Multan | Physiotherapy — PainFix",
    metaDescription:
      "Sciatica treatment in Multan for kamar se tang tak jane wala dard. Learn warning signs and assessment-led rehabilitation options at PainFix.",
    intro: [
      "Sciatica is a term commonly used for pain travelling from the lower back or buttock into the leg, often associated with irritation of a lumbosacral nerve root. Hip and peripheral-nerve conditions can produce similar symptoms, so the pattern and examination matter.",
      "Physiotherapy may help improve activity tolerance and function. Assessment considers symptom distribution, strength, sensation, reflexes when indicated, aggravating movements and any features that require medical referral.",
    ],
    symptoms: [
      "Pain radiating from the back into the leg",
      "Burning or shooting sensation",
      "Numbness or tingling in the leg or foot",
      "Weakness in the affected leg",
      "Pain worsened by sitting",
    ],
    causes: [
      "Lumbar disc herniation with nerve-root involvement",
      "Narrowing around a spinal nerve (foraminal or central stenosis)",
      "Other spinal or peripheral-nerve conditions that can mimic sciatica",
      "Hip or deep-gluteal disorders that can refer pain into the leg",
    ],
    riskFactors: [
      "Sedentary lifestyle",
      "Heavy lifting",
      "Being overweight",
      "Age-related disc changes",
      "Previous back problems",
    ],
    whenToSee: [
      "Seek emergency assessment for new bladder or bowel dysfunction, urinary retention with saddle-area numbness, or rapidly progressive weakness in one or both legs.",
      "Arrange prompt medical assessment for new or worsening foot drop, substantial motor weakness, bilateral leg symptoms, fever/systemic illness, significant trauma or a history of cancer.",
      "Book a clinical assessment when radiating leg pain, numbness or tingling persists, worsens, limits walking or sleep, or repeatedly returns.",
      "A scan is not automatically required; imaging is considered when examination findings or the clinical course make the result likely to change management.",
    ],
    howWeTreat: [
      "Assessment to locate the source of irritation",
      "Education and activity modification based on symptom response",
      "Manual therapy, if indicated, as an adjunct rather than a stand-alone treatment",
      "Individually selected movement and nerve-mobility exercises when tolerated",
      "Progressive trunk, hip and lower-limb strengthening",
      "Monitoring of neurological signs and functional progress",
    ],
    recovery:
      "Recovery varies with the cause, duration, severity and presence of neurological deficits. Many people improve without surgery, but physiotherapy is not a guaranteed cure and does not replace medical review when weakness progresses. Track walking tolerance, sleep, leg symptoms, strength and daily function.",
    urgentWarning:
      "New bladder or bowel dysfunction, urinary retention with saddle-area numbness, or rapidly progressive leg weakness requires emergency assessment. New foot drop or worsening motor weakness needs prompt medical review.",
    faqs: [
      {
        q: "What is the best treatment for sciatica?",
        a: "There is no single best treatment for every person. Management may include education, staying active within tolerance, individually selected exercise and manual therapy as an adjunct. The plan depends on symptom behaviour, neurological examination and the likely cause.",
      },
      {
        q: "Does sciatica always mean a slipped disc?",
        a: "No. Disc herniation is one possible cause, but spinal stenosis and other conditions can produce similar symptoms. A clinical assessment helps distinguish likely sources.",
      },
      {
        q: "Can sciatica get better without surgery?",
        a: "Many people improve with non-surgical care. Surgery may be considered by a specialist for selected cases, particularly when significant neurological deficits or persistent disabling symptoms warrant it.",
      },
      {
        q: "Should I stretch the sciatic nerve?",
        a: "Nerve mobility exercises are not suitable for everyone and should not reproduce or intensify radiating symptoms. A physiotherapist can assess whether a gentle slider or another approach is appropriate.",
      },
      {
        q: "When is sciatica urgent?",
        a: "New bladder or bowel dysfunction, saddle-area numbness, or rapidly progressive leg weakness needs emergency assessment. New foot drop or worsening motor weakness needs prompt medical review.",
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
      "Physiotherapy can support symptom management and functional recovery. Treatment is adjusted to the stage and irritability of the condition; forceful stretching during a highly painful phase may aggravate symptoms.",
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
      "Education about the variable course and symptom-sensitive loading",
      "Gentle, tolerable mobility work during a painful or irritable phase",
      "Joint mobilisation or soft-tissue techniques when appropriate and tolerated",
      "Progressive range-of-motion and strengthening as irritability allows",
      "Home exercises adjusted to pain response, sleep and daily function",
    ],
    recovery:
      "Frozen shoulder often follows a prolonged and variable course, and recovery may take many months. Physiotherapy cannot guarantee that the condition will resolve faster. The plan should match pain irritability and functional restriction, with progress monitored through sleep, dressing, reaching, external rotation and other patient-specific tasks.",
    faqs: [
      {
        q: "How long does frozen shoulder take to improve?",
        a: "The course varies considerably and may last many months. Age, diabetes, symptom irritability and functional restriction can influence recovery. Treatment is adjusted over time; no fixed recovery date can be promised.",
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
      "Knee pain and ghutno ke dard ki physiotherapy in Multan. Assessment-led care for stiffness, swelling and difficulty walking or using stairs at PainFix.",
    intro: [
      "Knee pain may arise from osteoarthritis, patellofemoral pain, tendon problems, meniscal or ligament injury, referred pain or other causes. Pain during stairs or squatting does not by itself confirm a meniscal tear or cartilage damage.",
      "Physiotherapy can help many people improve knee strength, mobility, balance and tolerance for walking and stairs. The programme should match the diagnosis or working clinical impression, irritability, goals and medical factors.",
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
      "Seek urgent medical assessment after a significant injury if the knee is visibly deformed, rapidly becomes very swollen, cannot bear weight, or cannot be actively straightened.",
      "A hot, red, markedly swollen knee with fever or feeling unwell needs urgent medical review to exclude infection or another acute condition.",
      "Arrange assessment for recurrent swelling, locking, giving way, persistent pain, loss of extension or difficulty with stairs and daily activities.",
      "Sudden calf swelling, warmth or pain, especially with breathlessness or chest pain, requires urgent medical assessment.",
    ],
    howWeTreat: [
      "Assessment of the knee and movement patterns",
      "Education and load management matched to the cause of knee pain",
      "Manual therapy, when appropriate, as an adjunct to active rehabilitation",
      "Progressive quadriceps, hip and calf strengthening",
      "Balance, walking, stair and sit-to-stand practice",
      "Return-to-activity planning and home exercise progression",
    ],
    recovery:
      "Recovery depends on the cause, severity, baseline strength, activity demands and consistency of rehabilitation. Some presentations improve over weeks, while osteoarthritis and significant injuries often need longer-term load management. Review progress using walking, stairs, swelling, range of motion, strength and patient-specific goals.",
    urgentWarning:
      "A hot, red, markedly swollen knee with fever, a deformed knee after injury, inability to bear weight after trauma, a locked knee, or rapidly increasing swelling needs urgent medical assessment.",
    faqs: [
      {
        q: "What causes knee pain when climbing stairs?",
        a: "Possible causes include patellofemoral pain, osteoarthritis, tendon problems and other joint conditions. Stair pain alone cannot identify the structure involved; assessment considers pain location, swelling, range, strength and functional tests.",
      },
      {
        q: "Can physiotherapy help a meniscus tear?",
        a: "Many people with non-obstructive meniscal symptoms can improve with structured rehabilitation. A locked knee, major traumatic injury, substantial swelling or inability to bear weight needs medical assessment.",
      },
      {
        q: "Is exercise safe for knee osteoarthritis?",
        a: "Appropriately dosed strengthening and aerobic activity are core treatments for knee osteoarthritis. Exercise should be adjusted to the person's symptoms and capacity; a temporary mild response is different from a sustained flare.",
      },
      {
        q: "Does knee pain always mean cartilage damage?",
        a: "No. Pain can arise from several tissues and can be influenced by sensitivity and load. Imaging findings do not always match pain or function.",
      },
      {
        q: "When should knee pain be checked urgently?",
        a: "A hot swollen knee with fever, major injury with inability to bear weight, deformity, a locked knee or rapidly increasing swelling needs urgent medical assessment.",
      },
    ],
    relatedServices: ["exercise-therapy", "manual-therapy", "pain-management", "acupuncture"],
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
      "Osteoarthritis is a whole-joint condition involving changes in cartilage, bone, synovium and surrounding tissues. It commonly affects the knee and hip and may cause pain, stiffness, swelling and reduced function.",
      "Exercise-based rehabilitation, education and appropriate activity or weight management are central non-surgical options. The goal is to improve symptoms and function, not to promise cartilage regrowth or a cure.",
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
      "Osteoarthritis is a long-term condition with symptoms that can fluctuate. Physiotherapy can improve strength, activity tolerance and function, but it does not reverse all joint changes. Progress is reviewed over time and the plan is adapted to symptoms, goals and medical advice.",
    urgentWarning:
      "A sudden hot, red, markedly swollen joint with fever or systemic illness needs urgent medical assessment. New inability to bear weight after injury or rapidly worsening symptoms also warrants prompt review.",
    faqs: [
      {
        q: "What is the best treatment for knee osteoarthritis?",
        a: "Core non-surgical management usually includes tailored strengthening and aerobic exercise, education and weight management when appropriate. Manual therapy may be an adjunct for short-term symptom or movement goals, not a replacement for exercise.",
      },
      {
        q: "Will exercise damage an arthritic knee?",
        a: "Appropriately selected and progressed exercise is a key treatment and is generally safe. Start at a tolerable level and adjust load if symptoms remain notably worse after activity.",
      },
      {
        q: "Can physiotherapy cure osteoarthritis?",
        a: "Physiotherapy does not cure osteoarthritis or reliably regrow cartilage. It can help reduce symptoms, improve strength and function, and support long-term self-management.",
      },
      {
        q: "Can I avoid knee replacement surgery?",
        a: "Some people manage symptoms without surgery; others may benefit from an orthopaedic opinion when pain and disability remain substantial despite appropriate non-surgical care. The decision is individual.",
      },
      {
        q: "Should I stop walking if I have knee osteoarthritis?",
        a: "Not automatically. Walking and other tolerable activities can be part of management. Adjust duration, pace or terrain to match symptoms and build capacity gradually.",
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
      "Stroke and falij rehabilitation in Multan. Task-specific physiotherapy for mobility, balance, transfers and daily activities after medical clearance at PainFix.",
    intro: [
      "After a stroke, physiotherapy may help address weakness, reduced balance, walking difficulty, arm and hand limitations and challenges with daily activities. Rehabilitation starts when the person is medically stable and the treating stroke team considers activity safe.",
      "The programme is individualised and may include repeated, task-specific practice of transfers, standing, walking, reaching and daily activities, alongside strength, balance and mobility work. Goals and intensity are adjusted to fatigue, cognition, medical status and functional ability.",
    ],
    symptoms: [
      "Weakness on one side",
      "Balance and walking difficulty",
      "Loss of coordination",
      "Muscle tightness",
      "Reduced hand or arm function",
    ],
    causes: [
      "Ischaemic stroke caused by interruption of blood flow",
      "Haemorrhagic stroke caused by bleeding",
      "The specific mechanism and contributing factors identified by the stroke team",
    ],
    riskFactors: [
      "High blood pressure",
      "Diabetes",
      "Smoking",
      "High cholesterol",
      "Previous stroke or heart disease",
    ],
    whenToSee: [
      "Ask the stroke team when mobilisation and rehabilitation are medically appropriate",
      "New or persistent difficulty with transfers, standing or walking after discharge",
      "Reduced arm, hand or leg function affecting daily tasks",
      "Falls, near-falls or difficulty maintaining balance",
      "Changes in tone, stiffness, pain or fatigue that limit function",
    ],
    howWeTreat: [
      "Detailed neurological assessment",
      "Task-specific movement retraining",
      "Balance and gait training",
      "Strengthening and mobility work",
      "Independence and daily-activity training",
    ],
    urgentWarning:
      "Sudden new facial drooping, arm or leg weakness, speech difficulty, vision loss or severe new balance/coordination problems may indicate another stroke. Seek emergency medical help immediately; do not wait for a physiotherapy appointment.",
    recovery:
      "Stroke recovery varies with lesion characteristics, initial severity, medical complications, cognition, mood, support and rehabilitation opportunities. Improvement can continue beyond the early recovery period, but no fixed timeline or outcome can be promised. Progress should be measured against meaningful goals such as transfers, walking, arm use, balance and daily independence.",
    faqs: [
      {
        q: "When should physiotherapy start after a stroke?",
        a: "The stroke team determines when mobilisation and rehabilitation are safe. Starting too early or with excessive intensity is not automatically better; timing and dose depend on medical stability and the person's condition.",
      },
      {
        q: "Can stroke rehabilitation be provided at home?",
        a: "Home-based rehabilitation may be appropriate after an assessment of medical stability, mobility, transfer safety, home environment and available support. The plan should match the person's goals and level of assistance required.",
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
      "Cervical radiculopathy and gardan ki nas ke dard ka assessment in Multan. Learn about arm pain, tingling, weakness and when medical review is needed at PainFix.",
    intro: [
      "Cervical radiculopathy describes symptoms caused by irritation or dysfunction of a cervical nerve root. It can produce neck-related pain, tingling, altered sensation or weakness into the shoulder, arm or hand; shoulder and peripheral-nerve disorders can mimic it.",
      "Assessment considers symptom distribution, myotomal strength, sensation, reflexes and signs of possible spinal-cord involvement. Physiotherapy may support movement and function, but progressive neurological deficit requires prompt medical review.",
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
      "Neurological and musculoskeletal assessment, including myotomes, dermatomes and reflexes when indicated",
      "Manual therapy only when appropriate, as an adjunct to active care",
      "Graded cervical and upper-limb movement based on symptom response",
      "Progressive neck, scapular and upper-limb strengthening",
      "Education on activity modification and signs that require medical review",
    ],
    recovery:
      "Recovery depends on the cause, severity, duration and presence of neurological deficit. Some cases improve with conservative care, while persistent or progressive weakness needs medical assessment. Physiotherapy cannot guarantee avoidance of surgery; progress is reviewed through pain, sensation, strength, reflex findings when indicated and daily function.",
    faqs: [
      {
        q: "Does cervical radiculopathy always require surgery?",
        a: "No. Many people are initially managed non-operatively, but the decision depends on symptoms, neurological findings, imaging when indicated and response to care. Progressive weakness, signs of spinal-cord involvement or severe persistent symptoms require medical or specialist review.",
      },
      {
        q: "Why can a neck problem cause arm tingling or numbness?",
        a: "A cervical nerve root contributes sensation and motor function to parts of the arm and hand. Irritation can therefore cause radiating pain, tingling, numbness or weakness. A clinical examination helps distinguish this from shoulder or peripheral-nerve conditions.",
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
  {
    slug: "tennis-elbow",
    title: "Tennis Elbow (Lateral Elbow Pain)",
    summary: "Assessment and progressive rehabilitation for pain on the outer side of the elbow.",
    icon: "💪",
    metaTitle: "Tennis Elbow Treatment in Multan | PainFix Physiotherapy",
    metaDescription:
      "Tennis elbow physiotherapy in Multan for outer-elbow pain, gripping difficulty and loading intolerance. Assessment-led rehabilitation at PainFix.",
    intro: [
      "Tennis elbow, commonly called lateral elbow tendinopathy, is associated with pain around the outer elbow that is often aggravated by gripping, lifting or repeated wrist use. It can occur without playing tennis and is not always caused by a single tendon injury.",
      "Assessment considers symptom location, grip and wrist-loading tolerance, work or sport demands, neck and nerve contributions, and other possible causes of elbow pain. Physiotherapy focuses on graded loading and return to useful activity.",
    ],
    symptoms: [
      "Pain or tenderness around the outer elbow",
      "Discomfort when gripping, lifting a kettle or carrying a bag",
      "Pain with resisted wrist extension or repeated forearm use",
      "Reduced tolerance for work, sport or household tasks",
      "Occasional pain extending into the forearm",
    ],
    causes: [
      "Repeated or increased loading of the wrist extensor muscle-tendon unit",
      "Sudden increase in gripping, lifting or repetitive work",
      "Insufficient recovery between demanding tasks",
      "A combination of occupational, sporting and individual factors",
      "Other elbow, cervical or peripheral-nerve conditions that can mimic lateral elbow tendinopathy",
    ],
    riskFactors: [
      "Repetitive gripping or lifting at work",
      "Sudden increase in racquet, gym or manual-work activity",
      "Prolonged or high-volume wrist and forearm loading",
      "Previous episodes of elbow pain",
      "Limited opportunity to vary tasks or recover between loads",
    ],
    whenToSee: [
      "Pain that persists, recurs or limits gripping, lifting, work or sport",
      "Marked loss of elbow movement or function",
      "New numbness, tingling or progressive weakness in the arm or hand",
      "Significant swelling, redness, warmth or fever around the elbow",
      "Urgent medical assessment after major trauma, visible deformity or inability to use the arm",
    ],
    howWeTreat: [
      "Assessment of elbow movement, grip tolerance, resisted wrist loading and relevant neck or nerve signs",
      "Education and temporary modification of aggravating loads without unnecessary prolonged rest",
      "Progressive wrist-extensor and forearm strengthening, adjusted to irritability and capacity",
      "Manual therapy as an optional short-term adjunct when appropriate, not a stand-alone tendon treatment",
      "Graded return to gripping, lifting, work and sport with progress reviewed against functional goals",
    ],
    recovery:
      "Recovery varies with symptom duration, loading demands, general health and the person's response to progressive rehabilitation. Improvement is usually judged by better grip and task tolerance over time; no fixed session count or recovery date can be guaranteed.",
    faqs: [
      {
        q: "Do I need to play tennis to develop tennis elbow?",
        a: "No. The name is misleading. It can affect people whose work, hobbies or daily activities involve repeated gripping, lifting or wrist loading.",
      },
      {
        q: "Should I completely rest my arm?",
        a: "Usually not for a prolonged period. Reducing the most provocative loads and gradually rebuilding capacity is generally more useful than complete inactivity. The starting load should match your symptoms and function.",
      },
      {
        q: "Which exercises help tennis elbow?",
        a: "Progressive wrist-extensor loading is commonly used, with the type and dose adjusted to irritability and capacity. Grip and functional loading are added as tolerated; no single exercise suits everyone.",
      },
      {
        q: "Can manual therapy cure tennis elbow?",
        a: "Manual therapy may be considered as a short-term adjunct for selected people, but it is not a guaranteed cure. Education, load management and progressive exercise are central parts of rehabilitation.",
      },
      {
        q: "Could outer-elbow pain come from the neck or a nerve?",
        a: "Yes. Cervical or peripheral-nerve conditions can sometimes produce similar symptoms. Assessment should consider the full symptom pattern rather than relying on one elbow test.",
      },
    ],
    relatedServices: ["manual-therapy", "exercise-therapy", "pain-management"],
  },
  {
    slug: "bells-palsy",
    title: "Bell's Palsy",
    summary:
      "Facial rehabilitation guidance following medical assessment for one-sided facial weakness.",
    icon: "🧠",
    metaTitle: "Bell's Palsy Physiotherapy in Multan | PainFix",
    metaDescription:
      "Bell's palsy rehabilitation in Multan. Learn about facial weakness, urgent medical assessment, eye care and individualised facial rehabilitation at PainFix.",
    intro: [
      "Bell's palsy is a diagnosis of acute peripheral facial nerve weakness that affects one side of the face. New facial weakness must not automatically be assumed to be Bell's palsy because a stroke and other medical conditions can cause facial asymmetry.",
      "A clinician should assess new facial weakness promptly. Physiotherapy is considered after medical assessment and diagnosis, with facial rehabilitation tailored to the pattern of weakness, movement control, eye symptoms and stage of recovery.",
    ],
    symptoms: [
      "Weakness or reduced movement on one side of the face",
      "Difficulty closing one eye or raising an eyebrow",
      "Reduced movement around the mouth or difficulty retaining liquids",
      "Changes in taste or sensitivity to sound in some people",
      "Eye dryness, watering or irritation when eyelid closure is affected",
    ],
    causes: [
      "Inflammation or dysfunction of the facial nerve",
      "A presumed viral-associated process in many cases, although the exact cause is not always established",
      "Other neurological or medical conditions that can resemble Bell's palsy and must be considered during diagnosis",
    ],
    riskFactors: [
      "Diabetes",
      "Pregnancy, particularly later pregnancy or the early post-partum period",
      "Recent viral illness in some cases",
      "Other individual health factors assessed by the treating clinician",
    ],
    whenToSee: [
      "Seek emergency medical help immediately for sudden facial weakness, especially with arm or leg weakness, speech difficulty, confusion, vision loss, severe imbalance or a sudden severe headache; these may be signs of stroke.",
      "Arrange urgent same-day medical assessment for new facial weakness even if it appears isolated, so the diagnosis and time-sensitive treatment options can be considered.",
      "Seek prompt eye-care advice if the affected eye does not close fully, becomes painful, red, very dry or develops blurred vision.",
      "Arrange review if facial movement worsens, new neurological symptoms appear, or recovery is not progressing as expected.",
    ],
    howWeTreat: [
      "Review of the medical diagnosis, onset, facial movement pattern, eye protection needs and relevant symptoms before starting rehabilitation",
      "Education on eye protection and adherence to medical advice; eye symptoms require appropriate medical or eye-care review",
      "Individualised facial movement retraining with gentle, accurate movements and feedback when indicated",
      "Avoidance of forceful repetitive facial exercises or unsupervised electrical stimulation as routine treatment",
      "Monitoring of facial symmetry, movement control, eye closure and functional tasks such as speaking and eating",
    ],
    recovery:
      "Many people improve, but the degree and timing of recovery vary. Prognosis depends on factors such as initial severity, eye involvement and associated symptoms. Some people experience residual weakness or involuntary linked movements; no fixed recovery timeline or complete recovery can be promised.",
    urgentWarning:
      "Sudden facial weakness can be a stroke. If it is accompanied by arm or leg weakness, speech or vision changes, severe imbalance, confusion or a sudden severe headache, seek emergency medical help immediately. Do not wait for a physiotherapy appointment.",
    faqs: [
      {
        q: "Is every case of facial paralysis Bell's palsy?",
        a: "No. Stroke and other neurological or medical conditions can cause facial weakness. New facial weakness needs prompt medical assessment; sudden symptoms with other stroke signs require emergency help.",
      },
      {
        q: "When should physiotherapy start for Bell's palsy?",
        a: "First obtain prompt medical assessment and follow the treating clinician's advice. Facial rehabilitation is selected according to the diagnosis, severity, movement pattern and stage of recovery rather than a fixed start date.",
      },
      {
        q: "What if I cannot close my eye?",
        a: "An eye that does not close fully can be at risk of dryness and injury. Seek prompt medical or eye-care advice about appropriate protection, and obtain urgent review for pain, redness or blurred vision.",
      },
      {
        q: "Do facial exercises or electrical stimulation guarantee recovery?",
        a: "No. There is no guaranteed exercise or electrical-stimulation protocol. Rehabilitation should be individualised, avoid forceful overtraining and be guided by facial movement control and clinical assessment.",
      },
      {
        q: "How long does Bell's palsy take to recover?",
        a: "Recovery varies. Some people improve over weeks to months, while others have persistent weakness or synkinesis. Your treating clinician can review progress and discuss the individual prognosis.",
      },
    ],
    relatedServices: ["stroke-rehabilitation", "exercise-therapy", "home-physiotherapy"],
  },
  {
    slug: "guillain-barre-syndrome",
    title: "Guillain–Barré Syndrome (GBS) Rehabilitation",
    summary:
      "Individualised rehabilitation after GBS, focusing on safe mobility, strength, fatigue and daily function.",
    icon: "🧠",
    metaTitle: "GBS Rehabilitation in Multan | Guillain–Barré Physiotherapy — PainFix",
    metaDescription:
      "GBS rehabilitation in Multan at PainFix. Physiotherapy for weakness, mobility, balance and fatigue after medical stabilisation.",
    intro: [
      "Guillain–Barré syndrome (GBS) is an acute immune-mediated disorder of the peripheral nerves. It can cause rapidly progressive weakness, altered sensation, pain and, in some cases, breathing, swallowing, heart-rate or blood-pressure complications. Suspected GBS is a medical emergency and requires hospital assessment; physiotherapy does not replace acute medical care.",
      "After medical stabilisation, rehabilitation is individualised to the person's neurological status, respiratory and cardiovascular tolerance, fatigue, pain, mobility and functional goals. Recovery can be prolonged and variable, so loading and progression must be carefully monitored.",
    ],
    symptoms: [
      "Progressive limb weakness, often starting in the legs",
      "Tingling or altered sensation",
      "Difficulty walking, standing or climbing stairs",
      "Reduced balance and coordination",
      "Fatigue and reduced activity tolerance",
      "Pain; sometimes facial, swallowing or respiratory involvement",
    ],
    causes: [
      "An abnormal immune response affecting peripheral nerves",
      "Sometimes follows a respiratory or gastrointestinal infection",
      "The exact trigger is not identified in every case",
    ],
    riskFactors: [
      "Recent infection",
      "Recent hospital admission or critical illness",
      "Residual weakness, fatigue or sensory changes after the acute episode",
    ],
    whenToSee: [
      "Suspected new GBS, rapidly worsening weakness, difficulty breathing or swallowing, fainting, or major changes in heart rate or blood pressure require emergency hospital assessment.",
      "Do not begin outpatient exercise during an unstable or rapidly progressing phase.",
      "After discharge, arrange rehabilitation in coordination with the treating neurologist and medical team.",
      "Seek reassessment if weakness, breathing symptoms, swallowing difficulty or autonomic symptoms worsen.",
    ],
    howWeTreat: [
      "Review medical stability, precautions, fatigue, pain, sensation, strength and functional status before each progression.",
      "Positioning, bed mobility, transfers and assisted mobility according to current ability.",
      "Submaximal, carefully dosed strengthening only when appropriate; avoid exercising to exhaustion or repeatedly overworking severely weak muscles.",
      "Gait, balance and stair training with suitable support and fall-risk management.",
      "Respiratory and endurance activity only within the treating team's guidance and the patient's clinical tolerance.",
      "Energy conservation, pacing, home-safety advice and measurable functional reassessment.",
    ],
    recovery:
      "GBS recovery varies from person to person and may continue for months or longer. Some people have residual weakness, sensory symptoms, pain or fatigue. Rehabilitation is paced to avoid excessive fatigue and is coordinated with medical follow-up; no fixed recovery time or complete recovery can be promised.",
    urgentWarning:
      "New or progressive weakness, shortness of breath, weak cough, difficulty swallowing, fainting or marked heart-rate/blood-pressure changes require emergency medical assessment. GBS is not an outpatient-first condition during its acute phase.",
    faqs: [
      {
        q: "Is GBS a condition that can be treated at home with physiotherapy?",
        a: "No during the acute or progressing phase. Suspected GBS requires urgent hospital assessment and medical management. Physiotherapy rehabilitation is planned after medical stabilisation and discharge clearance.",
      },
      {
        q: "Can exercise make GBS weakness worse?",
        a: "Excessive or fatiguing exercise can be counterproductive in some stages. Rehabilitation intensity is individualised, monitored and progressed without pushing the person to exhaustion.",
      },
      {
        q: "How long does GBS rehabilitation take?",
        a: "Recovery is highly variable and can take months or longer. Progress is tracked through strength, walking, transfers, endurance and daily activities rather than a guaranteed timeline.",
      },
    ],
    relatedServices: ["stroke-rehabilitation", "exercise-therapy", "home-physiotherapy"],
  },
  {
    slug: "spinal-cord-injury-rehabilitation",
    title: "Spinal Cord Injury Rehabilitation",
    summary:
      "Rehabilitation for mobility, transfers, strength, wheelchair skills and independence after spinal cord injury.",
    icon: "🧠",
    metaTitle: "Spinal Cord Injury Rehabilitation in Multan | PainFix",
    metaDescription:
      "Physiotherapy after spinal cord injury in Multan, with individualised mobility, transfer, strengthening, balance and wheelchair-skills rehabilitation.",
    intro: [
      "Spinal cord injury (SCI) can affect movement, sensation, trunk control, breathing, bladder and bowel function, skin integrity and autonomic regulation. The pattern depends on the level and completeness of injury and associated complications.",
      "Rehabilitation follows medical and spinal stability clearance. Goals are set around safe mobility, transfers, wheelchair or walking function, pressure management, participation and independence.",
    ],
    symptoms: [
      "Weakness or paralysis below the level of injury",
      "Altered or absent sensation",
      "Reduced trunk control and balance",
      "Difficulty with transfers, standing or walking",
      "Spasticity, pain or muscle spasms",
      "Changes in bladder, bowel or autonomic function",
    ],
    causes: [
      "Traumatic injury such as road-traffic incidents or falls",
      "Non-traumatic spinal cord disorders or compression",
      "Spinal surgery or other medical complications in selected cases",
    ],
    riskFactors: [
      "High-energy trauma",
      "Spinal disorders or lesions",
      "Associated fractures or neurological injury",
    ],
    whenToSee: [
      "New spinal trauma, new weakness or numbness, loss of bladder/bowel control, or severe spinal pain requires emergency assessment.",
      "Rehabilitation must wait until spinal stability, surgical precautions and medical restrictions are clarified.",
      "Seek prompt medical review for new pressure wounds, fever, unexplained autonomic symptoms or sudden functional decline.",
    ],
    howWeTreat: [
      "Review neurological level, precautions, skin, sensation, tone, respiratory status and functional goals.",
      "Bed mobility, positioning, pressure-relief education and transfer practice.",
      "Trunk control, upper-limb conditioning and strengthening within neurological and orthopaedic precautions.",
      "Wheelchair mobility, seating and supported standing or gait training when appropriate.",
      "Spasticity-aware positioning, range-of-motion and task-specific practice.",
      "Caregiver training, home access planning and coordinated referral for bladder, bowel, skin or autonomic concerns.",
    ],
    recovery:
      "Outcome depends on injury level, completeness, associated trauma, medical complications and rehabilitation access. Rehabilitation can improve function and independence even when neurological recovery is limited. Goals are individualised and reviewed regularly.",
    urgentWarning:
      "After trauma, new or worsening weakness, numbness, severe spinal pain, breathing difficulty or bladder/bowel changes require emergency medical assessment. Sudden severe headache, flushing or sweating with high blood pressure in a person at risk of autonomic dysreflexia needs urgent medical action.",
    faqs: [
      {
        q: "Can physiotherapy help after a spinal cord injury?",
        a: "Yes, after medical and spinal stability clearance. Rehabilitation may address transfers, wheelchair skills, strength, balance, supported standing, gait where appropriate and daily independence.",
      },
      {
        q: "Will everyone with spinal cord injury walk again?",
        a: "No. Walking recovery depends on injury level, completeness and other clinical factors. Rehabilitation goals should also prioritise transfers, wheelchair mobility, self-care and participation.",
      },
      {
        q: "Is home physiotherapy suitable after SCI?",
        a: "It may be suitable once the person is medically stable and the home environment, equipment, caregiver support and transfer safety have been assessed.",
      },
    ],
    relatedServices: ["stroke-rehabilitation", "exercise-therapy", "home-physiotherapy"],
  },
  {
    slug: "parkinsons-disease-rehabilitation",
    title: "Parkinson’s Disease Rehabilitation",
    summary:
      "Movement, balance, gait and daily-task training for people living with Parkinson’s disease.",
    icon: "🧠",
    metaTitle: "Parkinson’s Disease Physiotherapy in Multan | PainFix",
    metaDescription:
      "Parkinson’s disease rehabilitation in Multan. Individualised physiotherapy for gait, balance, mobility, posture, strength and daily function.",
    intro: [
      "Parkinson’s disease is a progressive neurological condition that can affect movement, balance and non-motor function. Common movement features include bradykinesia, rigidity, tremor and postural instability, although presentation varies.",
      "Physiotherapy does not cure Parkinson’s disease, but structured exercise and task-specific practice can help maintain mobility, balance, physical capacity and participation. Treatment is coordinated with the person's neurologist and medication schedule.",
    ],
    symptoms: [
      "Slowness of movement",
      "Muscle rigidity or tremor",
      "Short steps, shuffling or freezing episodes",
      "Reduced arm swing and turning difficulty",
      "Impaired balance or falls",
      "Difficulty with transfers, bed mobility or dual-task activities",
    ],
    causes: [
      "Progressive changes in brain circuits involved in movement",
      "A combination of biological and environmental factors; the cause is not fully understood in many cases",
    ],
    riskFactors: [
      "Increasing age",
      "Family history in some cases",
      "Other individual factors assessed by the medical team",
    ],
    whenToSee: [
      "Arrange medical assessment for new tremor, slowness, stiffness or unexplained gait change.",
      "Seek prompt review after repeated falls, sudden functional decline, fainting or new neurological symptoms.",
      "Emergency assessment is required for sudden stroke-like symptoms, serious injury or acute confusion.",
    ],
    howWeTreat: [
      "Assess gait, turning, freezing triggers, balance, transfers, posture, strength and falls risk.",
      "Use external cueing strategies such as visual floor targets, rhythm or verbal cues when helpful.",
      "Practise large-amplitude movement, sit-to-stand, turning, bed mobility and task-specific activities.",
      "Progressive resistance, aerobic and balance exercise matched to ability and medical status.",
      "Develop freezing, fall-prevention and home-safety strategies with caregiver involvement.",
      "Schedule demanding sessions around the person's best medication response when feasible and agreed with their medical team.",
    ],
    recovery:
      "Parkinson’s disease is progressive, so rehabilitation focuses on maintaining function, adapting strategies and supporting participation over time. Exercise tolerance, falls, walking speed, transfers and patient-selected goals are reviewed periodically.",
    urgentWarning:
      "Sudden facial droop, arm weakness, speech difficulty, new severe imbalance or acute confusion is not typical Parkinson’s progression and requires emergency assessment.",
    faqs: [
      {
        q: "Can physiotherapy cure Parkinson’s disease?",
        a: "No. Physiotherapy cannot cure Parkinson’s disease, but appropriately dosed exercise, cueing and task practice can support mobility, balance and daily function.",
      },
      {
        q: "Can physiotherapy help with freezing of gait?",
        a: "Cueing strategies and task-specific gait practice may help some people manage freezing. Triggers and the safest strategy should be assessed individually.",
      },
      {
        q: "Should exercise be done during medication 'off' periods?",
        a: "Exercise timing should be planned around symptom fluctuations and safety. Discuss medication-related changes with the neurologist; do not alter medication to fit a therapy session.",
      },
    ],
    relatedServices: ["stroke-rehabilitation", "exercise-therapy", "home-physiotherapy"],
  },
  {
    slug: "multiple-sclerosis-rehabilitation",
    title: "Multiple Sclerosis (MS) Rehabilitation",
    summary:
      "Support for mobility, balance, fatigue management and function in multiple sclerosis.",
    icon: "🧠",
    metaTitle: "Multiple Sclerosis Physiotherapy in Multan | PainFix",
    metaDescription:
      "Multiple sclerosis (MS) rehabilitation in Multan with individualised mobility, balance, strength, fatigue and functional exercise planning.",
    intro: [
      "Multiple sclerosis is an immune-mediated disease of the central nervous system. Symptoms vary according to lesion location and may include weakness, sensory change, spasticity, visual symptoms, fatigue, balance difficulty and bladder dysfunction.",
      "Physiotherapy is tailored to the person's current symptoms, disease course, heat sensitivity, fatigue and medical plan. It supports function and participation but does not treat the underlying disease or replace disease-modifying medical care.",
    ],
    symptoms: [
      "Limb weakness or heaviness",
      "Altered sensation, tingling or numbness",
      "Spasticity or muscle stiffness",
      "Balance, coordination or walking difficulty",
      "Fatigue and reduced endurance",
      "Visual, cognitive or bladder symptoms in some people",
    ],
    causes: [
      "Immune-mediated damage affecting myelin and other central nervous system structures",
      "The exact cause is not fully established; genetic and environmental factors may contribute",
    ],
    riskFactors: [
      "Family or personal susceptibility factors",
      "Certain environmental exposures identified in MS research",
      "Individual disease activity and associated health factors",
    ],
    whenToSee: [
      "New neurological symptoms, visual loss, marked weakness or a suspected relapse require prompt contact with the treating neurology team.",
      "Seek emergency care for sudden stroke-like symptoms, severe new weakness, inability to walk safely or acute breathing/swallowing problems.",
      "Do not assume new symptoms are an MS relapse; infection, heat and other conditions can cause symptom worsening.",
    ],
    howWeTreat: [
      "Assess strength, tone, sensation, balance, gait, fatigue, heat sensitivity and daily activity.",
      "Use energy conservation, pacing and rest planning to reduce avoidable fatigue.",
      "Progressive strengthening and aerobic exercise within individual tolerance.",
      "Balance, coordination, gait and transfer practice with appropriate support.",
      "Range-of-motion, positioning and spasticity-aware movement strategies.",
      "Review symptoms and coordinate changes with the treating neurologist; adjust exercise during relapse or illness.",
    ],
    recovery:
      "MS has a variable course, and rehabilitation goals change with symptoms and disease activity. The focus is to maintain function, manage fatigue, reduce falls risk and support meaningful daily activities without overexertion.",
    urgentWarning:
      "Sudden neurological deficits, acute visual loss, severe new weakness, inability to walk safely or new breathing/swallowing difficulty need urgent medical assessment. Fever or infection can worsen symptoms and should be medically reviewed.",
    faqs: [
      {
        q: "Can exercise worsen multiple sclerosis?",
        a: "Appropriately prescribed exercise is generally useful for many people with MS. Intensity, temperature, fatigue and symptom response should be monitored; avoid overheating and excessive exertion.",
      },
      {
        q: "Can physiotherapy cure MS?",
        a: "No. Physiotherapy does not cure MS or replace neurological treatment. It can support mobility, strength, balance, fatigue management and daily function.",
      },
      {
        q: "Should I exercise during an MS relapse?",
        a: "A suspected relapse needs medical review. Exercise should be modified or paused according to symptoms and the neurologist's advice, especially with new weakness, vision or balance problems.",
      },
    ],
    relatedServices: ["stroke-rehabilitation", "exercise-therapy", "home-physiotherapy"],
  },
  {
    slug: "cerebral-palsy-rehabilitation",
    title: "Cerebral Palsy Rehabilitation",
    summary: "Child- and family-centred support for movement, posture, mobility and participation.",
    icon: "🧠",
    metaTitle: "Cerebral Palsy Physiotherapy in Multan | PainFix",
    metaDescription:
      "Cerebral palsy rehabilitation in Multan with individualised mobility, strength, positioning, balance and participation goals for children and families.",
    intro: [
      "Cerebral palsy describes a group of permanent disorders of movement and posture caused by a non-progressive disturbance in the developing brain. The functional presentation can change as a child grows, and may include altered tone, weakness, contracture risk, pain and difficulties with mobility or self-care.",
      "Rehabilitation is child- and family-centred. Goals are based on the child's age, motor abilities, communication, associated conditions, equipment needs and participation at home, school and in the community.",
    ],
    symptoms: [
      "Delayed motor milestones",
      "Increased or reduced muscle tone",
      "Difficulty with balance, coordination or walking",
      "Involuntary movement or abnormal postures",
      "Joint stiffness or contracture risk",
      "Difficulty with transfers, play or self-care tasks",
    ],
    causes: [
      "A disturbance or injury to the developing brain before, during or shortly after birth",
      "Possible prenatal, perinatal or early postnatal contributors",
      "The cause is not identified in every child",
    ],
    riskFactors: [
      "Prematurity or low birth weight",
      "Certain prenatal or neonatal complications",
      "Brain injury, infection or stroke in early life",
    ],
    whenToSee: [
      "Seek paediatric assessment for delayed milestones, persistent asymmetry, unusual tone or loss of previously acquired skills.",
      "Loss of skills is not expected in cerebral palsy and requires medical reassessment.",
      "Urgent assessment is needed for seizures, breathing/swallowing difficulty, acute pain or sudden functional decline.",
    ],
    howWeTreat: [
      "Assess gross motor function, tone, range, strength, posture, transfers, gait and participation goals.",
      "Practise meaningful, task-specific activities such as rolling, sitting, standing, transfers and walking where appropriate.",
      "Caregiver coaching for safe handling, positioning, home practice and activity integration.",
      "Strength, balance and mobility work adapted to the child's abilities and fatigue.",
      "Review orthoses, mobility aids and seating needs with the relevant clinical team.",
      "Coordinate with paediatrics, orthopaedics, occupational therapy and speech/swallowing services when indicated.",
    ],
    recovery:
      "Cerebral palsy is lifelong, but function, participation and independence can develop with growth and appropriate support. Rehabilitation goals are reviewed as the child grows and family priorities change; no single programme suits every child.",
    urgentWarning:
      "Sudden loss of previously acquired skills, new seizures, breathing or swallowing difficulty, severe pain or acute weakness requires prompt medical assessment.",
    faqs: [
      {
        q: "Can physiotherapy cure cerebral palsy?",
        a: "No. Cerebral palsy is a lifelong condition. Physiotherapy can support movement skills, strength, positioning, mobility and participation.",
      },
      {
        q: "At what age should rehabilitation start?",
        a: "Early assessment is valuable when developmental concerns are identified. A paediatric clinician should guide timing and goals based on the child's needs.",
      },
      {
        q: "Will every child with cerebral palsy walk independently?",
        a: "No. Mobility outcomes vary widely. Goals may include independent walking, supported mobility, transfers, wheelchair skills, comfort or participation in play and school.",
      },
    ],
    relatedServices: ["exercise-therapy", "stroke-rehabilitation", "home-physiotherapy"],
  },
  {
    slug: "traumatic-brain-injury-rehabilitation",
    title: "Traumatic Brain Injury (TBI) Rehabilitation",
    summary:
      "Rehabilitation for movement, balance, coordination and daily function after brain injury.",
    icon: "🧠",
    metaTitle: "Traumatic Brain Injury Rehabilitation in Multan | PainFix",
    metaDescription:
      "Physiotherapy after traumatic brain injury in Multan, supporting mobility, balance, coordination, strength and safe return to daily activities.",
    intro: [
      "Traumatic brain injury can affect movement, balance, coordination, cognition, behaviour, sensation and endurance. Presentation ranges from mild concussion symptoms to severe injury with prolonged disability.",
      "Rehabilitation begins only when medically appropriate and follows the treating team's precautions. Physiotherapy focuses on safe movement, functional practice and participation, while cognitive, visual, vestibular and behavioural symptoms may require multidisciplinary care.",
    ],
    symptoms: [
      "Weakness or reduced coordination",
      "Balance and walking difficulty",
      "Dizziness or movement sensitivity",
      "Reduced endurance or fatigue",
      "Changes in attention, memory or processing",
      "Headache or sensitivity to light and noise",
    ],
    causes: [
      "Road-traffic collision",
      "Falls or impact to the head",
      "Sports or occupational injury",
      "Other blunt or penetrating head trauma",
    ],
    riskFactors: [
      "High-energy trauma",
      "Previous brain injury",
      "Associated fractures or other neurological injury",
    ],
    whenToSee: [
      "A recent head injury with worsening headache, repeated vomiting, seizure, confusion, unusual drowsiness, weakness or loss of consciousness requires emergency assessment.",
      "Do not start exercise-based rehabilitation before acute injury has been medically assessed.",
      "Seek reassessment for worsening dizziness, new neurological signs, repeated falls or deterioration in daily function.",
    ],
    howWeTreat: [
      "Review medical clearance, injury severity, precautions, cognition, vision, vestibular symptoms and falls risk.",
      "Progressive bed mobility, transfers, balance and gait training as appropriate.",
      "Coordination, strength and endurance exercises with symptom monitoring.",
      "Graded return to everyday activity, school, work or sport under appropriate guidance.",
      "Caregiver education, environmental safety and referral for cognitive, visual, vestibular or communication needs.",
      "Monitor headache, dizziness, fatigue and exertion response; avoid symptom-provoking progression.",
    ],
    recovery:
      "Recovery after TBI varies with injury severity, associated injuries, age, premorbid health and access to rehabilitation. Some symptoms resolve, while others require longer-term support. Progress is measured through safety, mobility, cognition-related function and participation.",
    urgentWarning:
      "After head injury, worsening headache, repeated vomiting, seizure, confusion, unusual drowsiness, new weakness, speech or vision changes require emergency medical assessment.",
    faqs: [
      {
        q: "Can physiotherapy help after a brain injury?",
        a: "Yes, when medically cleared. Physiotherapy can address mobility, balance, coordination, strength and safe activity progression as part of multidisciplinary rehabilitation.",
      },
      {
        q: "Can I return to sports quickly after concussion?",
        a: "Return to sport should follow a medically guided, graduated protocol. Do not return while symptomatic or skip stages.",
      },
      {
        q: "Does every TBI patient need the same rehabilitation?",
        a: "No. Treatment depends on injury severity, symptoms, cognition, balance, mobility and individual goals.",
      },
    ],
    relatedServices: ["stroke-rehabilitation", "exercise-therapy", "home-physiotherapy"],
  },
  {
    slug: "peripheral-neuropathy-rehabilitation",
    title: "Peripheral Neuropathy Rehabilitation",
    summary:
      "Support for weakness, altered sensation, balance and walking difficulties related to peripheral nerve disorders.",
    icon: "⚡",
    metaTitle: "Peripheral Neuropathy Physiotherapy in Multan | PainFix",
    metaDescription:
      "Peripheral neuropathy rehabilitation in Multan. Physiotherapy for balance, gait, strength and function alongside medical assessment of nerve symptoms.",
    intro: [
      "Peripheral neuropathy refers to disorders affecting nerves outside the brain and spinal cord. Depending on the nerves involved, symptoms may include numbness, burning pain, tingling, weakness, reduced protective sensation and balance difficulty.",
      "Physiotherapy can address functional consequences, but the underlying cause needs medical assessment. Diabetes, nutritional deficiency, medication effects, alcohol exposure, immune conditions and other disorders may require specific medical management.",
    ],
    symptoms: [
      "Burning, tingling or numbness in the hands or feet",
      "Reduced protective sensation",
      "Distal muscle weakness or foot drop",
      "Poor balance, especially in low light",
      "Pain or sensitivity to touch",
      "Difficulty walking or handling small objects",
    ],
    causes: [
      "Diabetes and metabolic disorders",
      "Vitamin deficiencies or other nutritional problems",
      "Medication or toxin exposure",
      "Immune-mediated, hereditary or inflammatory neuropathies",
      "Other systemic or compressive nerve disorders",
    ],
    riskFactors: [
      "Diabetes or impaired glucose regulation",
      "Nutritional deficiency",
      "Certain medications or toxin exposure",
      "Family history of inherited neuropathy",
    ],
    whenToSee: [
      "New, rapidly progressive or asymmetric weakness, new foot drop or widespread numbness needs prompt medical assessment.",
      "Seek urgent care for sudden weakness, breathing or swallowing difficulty, or rapidly ascending symptoms.",
      "Foot wounds, burns or infection in an area of reduced sensation require prompt medical review.",
    ],
    howWeTreat: [
      "Screen strength, sensation, proprioception, reflex-related functional changes, gait, balance and skin/foot safety.",
      "Balance and gait training with appropriate support and fall-prevention strategies.",
      "Strengthening of muscles with preserved capacity, avoiding excessive fatigue or unsafe loading.",
      "Functional practice for transfers, stairs and daily tasks.",
      "Education on daily foot inspection, footwear, skin protection and referral for wounds or infection.",
      "Coordinate with the medical team to address the underlying cause and monitor neurological change.",
    ],
    recovery:
      "Prognosis depends on the cause, severity, duration and whether the underlying condition can be treated. Physiotherapy may improve safety and function but cannot restore damaged nerves in every case. Monitor walking, falls, strength, sensation-related safety and skin integrity.",
    urgentWarning:
      "Rapidly ascending weakness, breathing or swallowing difficulty, sudden foot drop or rapidly progressive neurological symptoms require urgent medical assessment. A new foot wound or infection with reduced sensation also needs prompt review.",
    faqs: [
      {
        q: "Can physiotherapy cure peripheral neuropathy?",
        a: "Physiotherapy does not cure every cause of neuropathy. It can help address weakness, balance, gait and daily function while the underlying cause is assessed and managed medically.",
      },
      {
        q: "Can neuropathy cause falls?",
        a: "Yes. Reduced sensation, proprioception, distal weakness and altered balance can increase falls risk. A balance and gait assessment can guide safety strategies.",
      },
      {
        q: "Is foot drop from neuropathy treatable?",
        a: "Management depends on the cause and severity. Physiotherapy may address strength and gait safety, and an ankle-foot orthosis or medical investigation may be appropriate.",
      },
    ],
    relatedServices: ["stroke-rehabilitation", "exercise-therapy", "home-physiotherapy"],
  },
  {
    slug: "post-polio-syndrome-rehabilitation",
    title: "Post-Polio Rehabilitation",
    summary: "Pacing, mobility and function support for people with residual weakness after polio.",
    icon: "🧠",
    metaTitle: "Post-Polio Rehabilitation in Multan | PainFix",
    metaDescription:
      "Post-polio physiotherapy in Multan, with individualised mobility, strength, fatigue management and energy-conservation planning.",
    intro: [
      "People who have had poliomyelitis may live with residual weakness, muscle imbalance, joint problems or mobility limitations. Some develop new weakness, fatigue, pain or reduced endurance years later; this may be associated with post-polio syndrome, which requires medical assessment.",
      "Rehabilitation should avoid overuse and excessive fatigue. The programme focuses on energy conservation, safe mobility, appropriate activity and maintaining participation.",
    ],
    symptoms: [
      "Long-standing limb weakness or muscle wasting",
      "New or increased fatigue",
      "Muscle or joint pain",
      "Reduced walking or activity tolerance",
      "Difficulty with stairs, transfers or daily tasks",
      "New weakness after a period of stability",
    ],
    causes: [
      "Previous poliovirus infection affecting motor neurons",
      "Possible later post-polio syndrome in some survivors, after other causes of new symptoms are excluded",
    ],
    riskFactors: [
      "History of paralytic polio",
      "Residual weakness and biomechanical overload",
      "Other age-related or medical conditions affecting mobility",
    ],
    whenToSee: [
      "New weakness, swallowing difficulty, breathing symptoms or rapidly declining function needs prompt medical assessment.",
      "Post-polio syndrome is a diagnosis of exclusion; new symptoms should not automatically be attributed to old polio.",
      "Seek review for falls, new pain, pressure problems or loss of mobility.",
    ],
    howWeTreat: [
      "Review medical history, current weakness, pain, fatigue, respiratory symptoms and functional capacity.",
      "Use energy conservation, pacing and activity modification to reduce overuse.",
      "Submaximal strengthening only for muscles with adequate strength and without provoking prolonged fatigue or pain.",
      "Gait, transfer, balance and mobility-aid assessment to improve safety and reduce energy cost.",
      "Range-of-motion and positioning to manage secondary stiffness and discomfort.",
      "Coordinate orthotic, respiratory or medical referrals when indicated.",
    ],
    recovery:
      "Post-polio rehabilitation aims to preserve function, reduce avoidable overload and improve efficiency rather than push maximal strengthening. Outcomes depend on residual motor capacity, associated conditions and pacing.",
    urgentWarning:
      "New breathing or swallowing difficulty, rapidly progressive weakness or acute loss of function requires urgent medical assessment.",
    faqs: [
      {
        q: "Should people with post-polio weakness do heavy strengthening?",
        a: "Not routinely. Exercise must be carefully dosed; overwork weakness, prolonged fatigue or pain are warning signs to reduce load and reassess.",
      },
      {
        q: "Can physiotherapy help post-polio syndrome?",
        a: "It may help with pacing, mobility, energy conservation, orthotic needs and selected low-fatigue exercise. Medical assessment is needed to confirm the cause of new symptoms.",
      },
      {
        q: "Is new weakness always post-polio syndrome?",
        a: "No. Other neurological, musculoskeletal, endocrine, nutritional and medical causes should be assessed before attributing new weakness to post-polio syndrome.",
      },
    ],
    relatedServices: ["exercise-therapy", "home-physiotherapy", "post-surgical-rehabilitation"],
  },
];

export const conditionMap = Object.fromEntries(conditions.map((c) => [c.slug, c]));

export function getCondition(slug: string): Condition | undefined {
  return conditionMap[slug];
}
