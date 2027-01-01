import type { Faq } from "./services";
import {
  Activity,
  Award,
  Bone,
  Brain,
  Dumbbell,
  Footprints,
  Hand,
  ShieldCheck,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface Condition {
  slug: string;
  title: string;
  summary: string; // short description for cards
  icon: LucideIcon;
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
    icon: Activity,
    metaTitle: "Back Pain & Kamar Dard Treatment in Multan | PainFix",
    metaDescription:
      "Back pain and kamar dard physiotherapy in Multan. Understand common causes, warning signs and assessment-led treatment options at PainFix.",
    intro: [
      "Lower back pain can arise from several interacting factors, including muscle or connective-tissue strain, joint or disc-related pain, nerve irritation and changes in activity or load. Symptoms alone do not identify one exact structure.",
      "Most episodes do not indicate serious spinal damage. At PainFix in Shalimar Colony, Multan, assessment considers symptom behaviour, neurological findings, relevant medical history and the activities affected. Physiotherapy may then combine practical pain-management strategies with graded movement, progressive strengthening and a return to everyday activity.",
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
      "History and physical examination, including neurological screening when indicated, to identify likely pain drivers and features requiring medical review",
      "Clear advice on activity, pacing, positions and lifting based on the patient's symptoms and functional goals",
      "Manual therapy when indicated to address short-term pain or movement limitations, alongside active rehabilitation rather than as a stand-alone treatment",
      "Graded trunk, hip and lower-limb strengthening selected according to irritability, capacity and goals",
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
      {
        q: "Can I get back pain physiotherapy at home in Multan?",
        a: "PainFix offers home physiotherapy visits across Multan, subject to address, clinician availability and whether your condition can be managed safely at home. Confirm the visit fee and arrangements before booking.",
      },
    ],
    relatedServices: [
      "manual-therapy",
      "exercise-therapy",
      "pain-management",
      "dry-needling",
      "acupuncture",
    ],
  },
  {
    slug: "neck-pain",
    title: "Neck Pain",
    summary: "Ease stiffness, headaches and pain caused by posture, strain or injury.",
    icon: Bone,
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
      "dry-needling",
      "acupuncture",
    ],
  },
  {
    slug: "sciatica",
    title: "Sciatica",
    summary: "Calm nerve pain radiating from the lower back down into the leg.",
    icon: Zap,
    metaTitle: "Sciatica & Nerve Pain Treatment in Multan | PainFix",
    metaDescription:
      "Sciatica (kamar se tang tak dard) treatment in Multan. Assessment-led care for leg pain, tingling and weakness at PainFix.",
    intro: [
      "Sciatica describes pain travelling from the lower back or buttock into the leg, often associated with irritation of a lumbosacral nerve root. People may describe it as kamar se tang tak jane wala dard or sciatic nerve pain. Hip and peripheral-nerve conditions can produce similar symptoms, so the distribution and clinical examination matter.",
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
      "Lumbar, hip and neurological assessment, including myotomes, dermatomes and reflexes when indicated, to identify likely sources and referral needs",
      "Education, pacing and activity modification guided by symptom response and functional goals",
      "Manual therapy only when clinically indicated, as an adjunct to active rehabilitation rather than a stand-alone treatment",
      "Individually selected movement and neural mobilisation only when examination supports it and symptoms remain tolerable",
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
    icon: Dumbbell,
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
    icon: Footprints,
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
    relatedServices: ["exercise-therapy", "manual-therapy", "pain-management"],
  },
  {
    slug: "osteoarthritis",
    title: "Osteoarthritis",
    summary: "Reduce joint pain and stiffness and stay active for longer.",
    icon: Bone,
    metaTitle: "Knee Osteoarthritis Physiotherapy in Multan | PainFix",
    metaDescription:
      "Knee osteoarthritis physiotherapy in Multan for pain, stiffness and difficulty with stairs or walking. Individual care at PainFix.",
    intro: [
      "Knee osteoarthritis is a whole-joint condition involving cartilage, bone, synovium and surrounding tissues. It may cause pain, stiffness, swelling, reduced knee movement and difficulty with walking, stairs, sit-to-stand tasks or prolonged standing. Osteoarthritis can also affect the hip and other joints.",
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
      "Individualised quadriceps, hip and lower-limb strengthening, with aerobic and functional exercise progressed to the patient's tolerance",
      "Manual therapy may be used as an adjunct for short-term pain or mobility goals when appropriate; it does not replace progressive exercise",
      "Symptom-modulation strategies selected only when indicated and reviewed for meaningful benefit",
      "Practical activity pacing and weight-management discussion when relevant to the patient's goals and preferences",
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
    relatedServices: ["exercise-therapy", "pain-management", "manual-therapy", "acupuncture"],
  },
  {
    slug: "plantar-fasciitis",
    title: "Plantar Fasciitis",
    summary: "Assessment and rehabilitation for persistent heel pain and painful first steps.",
    icon: Footprints,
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
    icon: Award,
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
    relatedServices: [
      "sports-rehabilitation",
      "exercise-therapy",
      "manual-therapy",
      "dry-needling",
    ],
  },
  {
    slug: "stroke-rehabilitation",
    title: "Stroke Rehabilitation",
    summary: "Regain movement, strength and independence after a stroke.",
    icon: Brain,
    metaTitle: "Stroke Recovery Guide | PainFix Multan",
    metaDescription:
      "Understand movement, balance and daily-function changes after stroke (falij), rehab goals and when to seek physiotherapy assessment at PainFix in Multan.",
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
    icon: Zap,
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
    relatedServices: [
      "manual-therapy",
      "posture-ergonomic-assessment",
      "pain-management",
      "dry-needling",
    ],
  },
  {
    slug: "balance-disorders",
    title: "Vertigo & Balance Disorders",
    summary: "Assessment-led care for vertigo, dizziness, unsteadiness and fall risk.",
    icon: Waves,
    metaTitle: "Vertigo & Balance Physiotherapy in Multan | PainFix",
    metaDescription:
      "Vertigo and dizziness physiotherapy in Multan. Vestibular assessment, balance rehabilitation and fall-risk support at PainFix.",
    intro: [
      "Vertigo and dizziness can arise from inner-ear, neurological, cardiovascular, medication-related and other causes. A careful history and examination help distinguish likely vestibular problems from conditions that need medical assessment. Balance difficulties can also occur after stroke, illness or deconditioning.",
      "When physiotherapy is appropriate, treatment may include vestibular rehabilitation, gaze-stabilisation or balance exercises selected for the diagnosis and symptom response. Repositioning procedures are considered only for a confirmed positional vertigo presentation and when delivered by a suitably trained clinician.",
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
      "Vestibular rehabilitation selected according to assessment findings, such as gaze-stabilisation, habituation or balance exercises when indicated",
      "Home safety and confidence building",
    ],
    recovery:
      "Progress depends on the underlying cause, symptom duration, medical factors and the person's starting balance and mobility. The plan is reviewed using dizziness response, gait, balance, falls risk and daily function; no fixed recovery timeline is promised.",
    faqs: [
      {
        q: "Can balance be improved at any age?",
        a: "Yes — targeted training improves balance and reduces fall risk at any age.",
      },
      {
        q: "Does every type of vertigo need the same treatment?",
        a: "No. Treatment depends on the cause. Some confirmed positional vertigo presentations may be suitable for a clinician-performed repositioning procedure, while other vestibular conditions may need different exercises or medical assessment.",
      },
      {
        q: "When should dizziness be assessed urgently?",
        a: "Sudden severe dizziness with new weakness, facial drooping, speech or vision changes, severe headache, chest pain, fainting or inability to walk safely needs urgent medical assessment. Do not assume these symptoms are an inner-ear problem.",
      },
      {
        q: "Do you offer home visits for this?",
        a: "Home visits may be available for suitable patients who cannot travel. The clinician first considers medical safety, transfer ability and the home environment.",
      },
    ],
    relatedServices: ["exercise-therapy", "home-physiotherapy", "stroke-rehabilitation"],
  },
  {
    slug: "post-surgical-rehabilitation",
    title: "Post Surgical Rehabilitation",
    summary: "Restore strength, movement and function safely after surgery.",
    icon: ShieldCheck,
    metaTitle: "Recovery After Surgery: Rehab Guide | PainFix",
    metaDescription:
      "Learn about rehab stages, movement precautions and daily activity after surgery. Follow your surgeon’s guidance and ask PainFix about physiotherapy.",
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
    icon: Bone,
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
    icon: Dumbbell,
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
    icon: Hand,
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
    icon: Brain,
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
];

export const conditionMap = Object.fromEntries(conditions.map((c) => [c.slug, c]));

export function getCondition(slug: string): Condition | undefined {
  return conditionMap[slug];
}

export type ConditionPageData = Omit<Condition, "icon">;

export function getConditionPageData(slug: string): ConditionPageData | undefined {
  const condition = getCondition(slug);
  if (!condition) return undefined;

  const { icon, ...pageData } = condition;
  void icon;
  return pageData;
}
