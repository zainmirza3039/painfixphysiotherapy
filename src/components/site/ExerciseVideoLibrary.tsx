import { Play } from "lucide-react";

export type ExerciseVideo = {
  id: string;
  name: string;
  focus: string;
  channel: string;
  sourceTitle: string;
  start?: number;
  safetyNote?: string;
  kind?: "exercise" | "education";
};

export const exerciseVideos: ExerciseVideo[] = [
  {
    id: "RZi6di5IjW8",
    name: "Pelvic tilts",
    focus: "Gentle lumbopelvic movement",
    channel: "Nottingham University Hospitals NHS Trust",
    sourceTitle: "Pelvic Tilts - Spine School",
  },
  {
    id: "HXSZHLGNSyU",
    name: "Cat–cow",
    focus: "Controlled spinal mobility",
    channel: "Doctor O'Donovan with physiotherapist Ella Boys",
    sourceTitle: "8 best exercises to treat lower back pain",
    start: 10,
  },
  {
    id: "1UVIT5G1R2k",
    name: "Single knee-to-chest",
    focus: "Comfortable hip and lumbar flexion",
    channel: "Hospital for Special Surgery",
    sourceTitle: "Stretches and Exercises for Lower Back Pain",
  },
  {
    id: "HXSZHLGNSyU",
    name: "Glute bridge",
    focus: "Hip extensor strengthening",
    channel: "Doctor O'Donovan with physiotherapist Ella Boys",
    sourceTitle: "8 best exercises to treat lower back pain",
    start: 183,
  },
  {
    id: "HXSZHLGNSyU",
    name: "Bird-dog",
    focus: "Trunk and pelvic control",
    channel: "Doctor O'Donovan with physiotherapist Ella Boys",
    sourceTitle: "8 best exercises to treat lower back pain",
    start: 401,
  },
  {
    id: "g_BYB0R-4Ws",
    name: "Dead bug",
    focus: "Core control during opposite limb movement",
    channel: "Children's Hospital Colorado",
    sourceTitle: "Core Exercise: Dead Bug",
  },
  {
    id: "mgqvn7KoA1A",
    name: "Neck mobility and strengthening",
    focus: "Gentle cervical movement and neck muscle control",
    channel: "Doctor O'Donovan with physiotherapist Ella Boys",
    sourceTitle: "Do these 9 exercises to relieve neck pain",
  },
  {
    id: "YYExBDkFzcY",
    name: "Sciatic nerve glides",
    focus: "Seated, standing and lying nerve-glide options",
    channel: "Doctor O'Donovan with physiotherapist Ella Boys",
    sourceTitle: "Do these exercises for FAST sciatica pain relief",
    start: 18,
    safetyNote:
      "Keep nerve-glide movements gentle; stop if leg pain, tingling or numbness increases.",
  },
  {
    id: "EffqyD8Dc2M",
    name: "Frozen shoulder exercises",
    focus: "Condition-specific shoulder mobility",
    channel: "British Elbow & Shoulder Society",
    sourceTitle: "Exercises for Frozen Shoulder",
  },
  {
    id: "oyMxWUWNou8",
    name: "Knee strengthening exercises",
    focus: "Quadriceps activation and knee control",
    channel: "Royal United Hospitals Bath NHS Foundation Trust",
    sourceTitle: "Knee Osteoarthritis exercise series",
  },
  {
    id: "7u3nFDfQgDw",
    name: "Plantar fascia and calf exercises",
    focus: "Foot-sole and calf mobility and strengthening",
    channel: "Samsung Medical Center (Samsung Seoul Hospital)",
    sourceTitle: "Guide to Plantar Fasciitis Exercises",
    start: 51,
  },
  {
    id: "qmYnoC0G9EQ",
    name: "Rotator cuff exercises",
    focus: "Shoulder cuff strengthening",
    channel: "Active Rehabilitation Physiotherapy South Brisbane",
    sourceTitle: "Rotator Cuff Exercises",
  },
  {
    id: "3GbpbuwcWDk",
    name: "Post-stroke upper-limb exercises",
    focus: "Supported upper-limb range of motion and movement practice",
    channel: "SingHealth / Singapore General Hospital",
    sourceTitle: "Post-Stroke Exercises (Part 1: Upper Limb)",
    safetyNote:
      "Use therapist or caregiver guidance. Support the affected arm and never pull on a weak shoulder.",
  },
  {
    id: "BM0P-iLSlbs",
    name: "Post-stroke lower-limb exercises",
    focus: "Lower-limb movement practice after stroke",
    channel: "SingHealth / Singapore General Hospital",
    sourceTitle: "Post-Stroke Exercises (Part 2: Lower Limb)",
    safetyNote:
      "Practise only with the support and guarding advised by the treating rehabilitation team.",
  },
  {
    id: "ivyANgfRbdE",
    name: "Return to exercise after birth",
    focus: "Postnatal return-to-exercise guidance",
    channel: "Shrewsbury and Telford Hospital NHS Trust",
    sourceTitle: "Return to exercise after birth",
    safetyNote:
      "Follow postnatal recovery guidance and obtain individual advice if you have pain, wound concerns or pelvic-floor symptoms.",
  },
  {
    id: "n8s-8KtfgFM",
    name: "Strength and balance for older adults",
    focus: "Supported lower-limb strength and balance practice",
    channel: "Chartered Society of Physiotherapy",
    sourceTitle: "Stay Active at Home - Strength and balance exercises for older adults",
    safetyNote: "Use a stable support and choose a level appropriate to balance and falls risk.",
  },
  {
    id: "og33hoO-8AQ",
    name: "Facial palsy exercise programme",
    focus: "Gentle facial movement practice",
    channel: "Worcestershire Acute Hospitals NHS Trust",
    sourceTitle: "Facial exercises and massage routine",
    safetyNote:
      "Only follow facial exercises after assessment and recommendation by a facial rehabilitation therapist; forceful or unsuitable practice may be counterproductive.",
  },
  {
    id: "1dHe_kQV00A",
    name: "Your first physiotherapy appointment",
    focus: "What happens during an initial musculoskeletal physiotherapy assessment",
    channel: "NHS Greater Glasgow and Clyde",
    sourceTitle: "What to expect at your first MSK Physiotherapy appointment",
    kind: "education",
  },
  {
    id: "24P7cTOjsVM",
    name: "Understanding and managing back pain",
    focus: "Patient education on back pain and practical management",
    channel: "NHS",
    sourceTitle: "How to treat back pain",
    kind: "education",
  },
  {
    id: "7TAslg8p2Vo",
    name: "ACL rehabilitation",
    focus: "Early rehabilitation after ACL injury or reconstruction",
    channel: "Matthew Boes, referenced by NHS Greater Glasgow and Clyde ACL guidance",
    sourceTitle: "ACL Reconstruction Rehab",
    kind: "exercise",
  },
  {
    id: "YLo7hF-fU-A",
    name: "Sports injury prevention and treatment",
    focus: "Clinical discussion of common sports injuries, risk factors and prevention",
    channel: "Hospital for Special Surgery",
    sourceTitle: "Keeping Athletes in the Game: Injury Prevention, Identification and Treatment",
    kind: "education",
  },
  {
    id: "F8_ME4VwTiw",
    name: "Ergonomic workstation setup",
    focus: "Practical desk and workstation adjustments to reduce avoidable strain",
    channel: "Hospital for Special Surgery",
    sourceTitle: "Ergonomics Expert Explains How to Set Up Your Desk",
    kind: "education",
  },
  {
    id: "KbmWLB9ATjs",
    name: "TENS machine: patient instruction",
    focus: "How a TENS unit is operated and basic precautions",
    channel: "NHS Tayside Pain Service",
    sourceTitle: "TENS Operator Instruction",
    kind: "education",
  },
  {
    id: "PGVngcPArzc",
    name: "Child movement and rolling",
    focus: "A paediatric physiotherapy movement demonstration",
    channel: "Fraser Valley Child Development Centre",
    sourceTitle: "Rolling Demonstration",
    kind: "exercise",
  },
  {
    id: "1tuC05eMScU",
    name: "Cupping therapy: evidence, benefits and safety",
    focus: "Patient-facing overview of cupping and potential adverse effects",
    channel: "Prof. Dr. Muhammed Keskin",
    sourceTitle: "Cupping Therapy: a medical and scientific overview",
    kind: "education",
    safetyNote:
      "This is general information, not a recommendation to undergo cupping. Evidence is limited and risks depend on the technique; use the PainFix article's safety guidance and seek individual clinical advice.",
  },
  {
    id: "C_3phB93rvI",
    name: "Understanding chronic pain",
    focus: "How biological, social and psychological factors can influence persistent pain",
    channel: "Meg Foundation",
    sourceTitle: "Understanding Pain in less than 5 minutes",
    kind: "education",
  },
  {
    id: "DTYRUhstVdY",
    name: "Joint mobilisation and manipulation",
    focus: "An overview comparing two manual therapy approaches",
    channel: "Dr. Robson Sitta Physiotherapy Clinic",
    sourceTitle: "Manual Therapy: Mobilization vs Joint Manipulation",
    kind: "education",
  },
];

const articleVideoIds: Record<string, string[]> = {
  "best-exercises-for-lower-back-pain": [
    "RZi6di5IjW8",
    "HXSZHLGNSyU:10",
    "1UVIT5G1R2k",
    "HXSZHLGNSyU:183",
    "HXSZHLGNSyU:401",
    "g_BYB0R-4Ws",
  ],
  "back-pain-treatment-in-multan": ["RZi6di5IjW8", "HXSZHLGNSyU:10", "HXSZHLGNSyU:183"],
  "how-physiotherapy-helps-sciatica": ["YYExBDkFzcY"],
  "best-exercises-for-neck-pain": ["mgqvn7KoA1A"],
  "frozen-shoulder-recovery-timeline": ["EffqyD8Dc2M"],
  "knee-pain-after-walking": ["oyMxWUWNou8"],
  "plantar-fasciitis-treatment": ["7u3nFDfQgDw"],
  "stroke-rehabilitation-guide": ["3GbpbuwcWDk", "BM0P-iLSlbs"],
  "disc-herniation-treatment": ["YYExBDkFzcY", "HXSZHLGNSyU:10"],
  "rotator-cuff-rehabilitation": ["qmYnoC0G9EQ"],
  "whiplash-injury": ["mgqvn7KoA1A"],
  "postnatal-physiotherapy": ["ivyANgfRbdE"],
  "bells-palsy-physiotherapy": ["og33hoO-8AQ"],
  "physiotherapy-for-elderly": ["n8s-8KtfgFM"],
  "text-neck-pain-from-mobile-phones": ["mgqvn7KoA1A"],
  "cervical-radiculopathy-treatment": ["mgqvn7KoA1A"],
  "kamar-dard-vs-sciatica-slipped-disc-nishaniyan": ["YYExBDkFzcY"],
  "safe-kamar-dard-exercises": [
    "RZi6di5IjW8",
    "HXSZHLGNSyU:10",
    "HXSZHLGNSyU:183",
    "HXSZHLGNSyU:401",
  ],
  "office-back-pain-movement-breaks-multan": ["RZi6di5IjW8", "HXSZHLGNSyU:10"],
  "movement-based-physiotherapy-approach-multan": [
    "HXSZHLGNSyU:10",
    "HXSZHLGNSyU:183",
    "HXSZHLGNSyU:401",
    "qmYnoC0G9EQ",
  ],
  "best-physiotherapist-in-multan": ["1dHe_kQV00A"],
  "causes-of-back-pain": ["24P7cTOjsVM"],
  "can-physiotherapy-avoid-surgery": ["1dHe_kQV00A"],
  "home-physiotherapy-benefits": ["1dHe_kQV00A"],
  "how-many-physiotherapy-sessions-needed": ["1dHe_kQV00A"],
  "office-ergonomics": ["F8_ME4VwTiw"],
  "acl-rehabilitation": ["7TAslg8p2Vo", "YLo7hF-fU-A"],
  "sports-injury-recovery": ["YLo7hF-fU-A"],
  "balance-disorders-fall-prevention": ["n8s-8KtfgFM"],
  "manual-therapy-explained": ["DTYRUhstVdY"],
  "electrotherapy-in-physiotherapy": ["KbmWLB9ATjs"],
  "pediatric-physiotherapy-guide": ["PGVngcPArzc"],
  "improve-athletic-performance-physiotherapy": ["YLo7hF-fU-A"],
  "how-long-does-physiotherapy-take-to-work": ["1dHe_kQV00A"],
  "what-is-hijama-cupping-therapy": ["1tuC05eMScU"],
  "is-hijama-safe-benefits-and-precautions": ["1tuC05eMScU"],
  "musculoskeletal-problems-to-watch-in-2027": ["YLo7hF-fU-A"],
  "kamar-dard-kab-serious-hota-hai": ["1dHe_kQV00A"],
  "low-back-pain-physio-clinic-multan-options": ["1dHe_kQV00A"],
  "first-physiotherapy-appointment-multan": ["1dHe_kQV00A"],
  "chronic-pain-physiotherapy-without-surgery-multan": ["C_3phB93rvI"],
  "physiotherapy-services-explained-multan": ["1dHe_kQV00A"],
  "choosing-painfix-physiotherapy-clinic-multan": ["1dHe_kQV00A"],
};

function videoKey(video: ExerciseVideo) {
  return video.start ? `${video.id}:${video.start}` : video.id;
}

const categoryVideoIds: Record<string, string[]> = {
  "back-pain": ["24P7cTOjsVM", "RZi6di5IjW8"],
  "neck-pain": ["mgqvn7KoA1A"],
  sciatica: ["YYExBDkFzcY"],
  "frozen-shoulder": ["EffqyD8Dc2M"],
  "knee-pain": ["oyMxWUWNou8"],
  "sports-injuries": ["YLo7hF-fU-A", "7TAslg8p2Vo"],
  "stroke-rehabilitation": ["3GbpbuwcWDk", "BM0P-iLSlbs"],
  posture: ["F8_ME4VwTiw"],
  "exercise-therapy": ["HXSZHLGNSyU:10", "HXSZHLGNSyU:183"],
  "manual-therapy": ["DTYRUhstVdY"],
  electrotherapy: ["KbmWLB9ATjs"],
  "home-physiotherapy": ["1dHe_kQV00A"],
  "pediatric-physiotherapy": ["PGVngcPArzc"],
  "neurological-rehabilitation": ["3GbpbuwcWDk", "BM0P-iLSlbs"],
  "elderly-care": ["n8s-8KtfgFM"],
  "womens-health": ["ivyANgfRbdE"],
  "sports-performance": ["YLo7hF-fU-A"],
  "recovery-tips": ["C_3phB93rvI"],
  "patient-education": ["1dHe_kQV00A"],
  hijama: ["1tuC05eMScU"],
};

export function getExerciseVideosForArticle(
  slug: string,
  category?: string,
  relevanceText = "",
): ExerciseVideo[] {
  const normalized = relevanceText.toLowerCase();
  let topicSpecificKeys: string[] | undefined;
  if (/bell.?s palsy|facial palsy|facial weakness/i.test(normalized)) {
    topicSpecificKeys = ["og33hoO-8AQ"];
  } else if (/plantar fasciitis|plantar fascia|heel pain/i.test(normalized)) {
    topicSpecificKeys = ["7u3nFDfQgDw"];
  } else if (/rotator cuff/i.test(normalized)) {
    topicSpecificKeys = ["qmYnoC0G9EQ"];
  } else if (/postnatal|postpartum|pelvic floor/i.test(normalized)) {
    topicSpecificKeys = ["ivyANgfRbdE"];
  } else if (/stroke|falij/i.test(normalized)) {
    topicSpecificKeys = ["3GbpbuwcWDk", "BM0P-iLSlbs"];
  } else if (/acl|anterior cruciate ligament/i.test(normalized)) {
    topicSpecificKeys = ["7TAslg8p2Vo", "YLo7hF-fU-A"];
  } else if (/hijama|cupping/i.test(normalized)) {
    topicSpecificKeys = ["1tuC05eMScU"];
  } else if (/electrotherapy|tens|ultrasound therapy/i.test(normalized)) {
    topicSpecificKeys = ["KbmWLB9ATjs"];
  } else if (/manual therapy|mobilisation|mobilization|manipulation/i.test(normalized)) {
    topicSpecificKeys = ["DTYRUhstVdY"];
  } else if (/chronic pain|persistent pain/i.test(normalized)) {
    topicSpecificKeys = ["C_3phB93rvI"];
  } else if (/ergonomic|workstation|desk setup/i.test(normalized)) {
    topicSpecificKeys = ["F8_ME4VwTiw"];
  } else if (/pediatric|paediatric|child development/i.test(normalized)) {
    topicSpecificKeys = ["PGVngcPArzc"];
  }
  const keys =
    articleVideoIds[slug] ??
    topicSpecificKeys ??
    categoryVideoIds[category ?? ""] ??
    categoryVideoIds["patient-education"];
  return keys
    .map((key) => exerciseVideos.find((video) => videoKey(video) === key))
    .filter((video): video is ExerciseVideo => Boolean(video));
}

export function ExerciseVideoEmbed({ video }: { video: ExerciseVideo }) {
  const src = `https://www.youtube-nocookie.com/embed/${video.id}${video.start ? `?start=${video.start}` : ""}`;

  return (
    <figure className="overflow-hidden border border-border bg-card">
      <div className="relative aspect-video bg-black">
        <iframe
          src={src}
          title={`${video.name} video by ${video.channel}`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
      <figcaption className="space-y-1 p-4">
        <h3 className="font-semibold text-foreground">{video.name}</h3>
        <p className="text-sm text-muted-foreground">{video.focus}</p>
        <p className="text-xs text-muted-foreground">
          Source: {video.channel}.{" "}
          <a
            href={`https://www.youtube.com/watch?v=${video.id}${video.start ? `&t=${video.start}s` : ""}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline underline-offset-2"
          >
            Watch on YouTube
          </a>
        </p>
        {video.safetyNote && (
          <p className="text-xs leading-relaxed text-muted-foreground">{video.safetyNote}</p>
        )}
      </figcaption>
    </figure>
  );
}

export function ExerciseVideoGroup({ type }: { type: "mobility" | "strengthening" }) {
  const videos = exerciseVideos.filter((video) =>
    type === "mobility"
      ? ["RZi6di5IjW8", "1UVIT5G1R2k"].includes(video.id) ||
        (video.id === "HXSZHLGNSyU" && video.start === 10)
      : ["Glute bridge", "Bird-dog", "Dead bug"].includes(video.name),
  );

  return (
    <div
      className="mt-6"
      aria-label={
        type === "mobility"
          ? "Mobility exercise video demonstrations"
          : "Strengthening exercise video demonstrations"
      }
    >
      <h3 className="mb-3 text-lg font-bold text-foreground">Watch the exercise demonstrations</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {videos.map((video) => (
          <ExerciseVideoEmbed key={video.name} video={video} />
        ))}
      </div>
    </div>
  );
}

export function ArticleExerciseVideos({ videos }: { videos: ExerciseVideo[] }) {
  if (!videos.length) return null;

  return (
    <section
      className="mt-7 rounded-xl border border-border bg-surface p-5 sm:p-6"
      aria-label="Related videos for this article"
    >
      <div className="mb-4 max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-secondary">
          Related videos for this topic
        </p>
        <h3 className="mt-1 font-heading text-xl font-bold text-foreground">
          Watch related videos
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          These videos provide topic-matched explanations or demonstrations to support this article.
          Use the written PainFix guidance as your main reference; a video does not replace an
          individual clinical assessment or treatment plan.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {videos.map((video) => (
          <ExerciseVideoEmbed key={videoKey(video)} video={video} />
        ))}
      </div>
    </section>
  );
}

export function ExerciseVideoLibrary() {
  return (
    <section aria-labelledby="exercise-video-library" className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">
          PainFix exercise library
        </p>
        <h2
          id="exercise-video-library"
          className="mt-2 font-heading text-2xl font-extrabold text-foreground"
        >
          Exercise demonstrations for common conditions
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Follow the written guidance in each PainFix article alongside these selected
          demonstrations. Videos are educational references, not individual exercise prescriptions.
          Choose movements according to symptoms and clinical assessment.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {exerciseVideos
          .filter((video) => video.kind !== "education")
          .map((video) => (
            <ExerciseVideoEmbed key={videoKey(video)} video={video} />
          ))}
      </div>
    </section>
  );
}

export function ExerciseVideoLibraryIcon() {
  return <Play className="h-4 w-4" aria-hidden="true" />;
}
