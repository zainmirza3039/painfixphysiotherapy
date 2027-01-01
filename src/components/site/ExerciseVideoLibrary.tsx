import { Play } from "lucide-react";

export type ExerciseVideo = {
  id: string;
  name: string;
  focus: string;
  channel: string;
  sourceTitle: string;
  start?: number;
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
];

const mobilityIds = ["RZi6di5IjW8", "HXSZHLGNSyU", "1UVIT5G1R2k"];
const strengtheningNames = ["Glute bridge", "Bird-dog", "Dead bug"];

export function ExerciseVideoEmbed({ video }: { video: ExerciseVideo }) {
  const src = `https://www.youtube-nocookie.com/embed/${video.id}${video.start ? `?start=${video.start}` : ""}`;

  return (
    <figure className="overflow-hidden border border-border bg-card">
      <div className="relative aspect-video bg-black">
        <iframe
          src={src}
          title={`${video.name} exercise demonstration by ${video.channel}`}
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
          Demonstration: {video.channel}.{" "}
          <a
            href={`https://www.youtube.com/watch?v=${video.id}${video.start ? `&t=${video.start}s` : ""}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline underline-offset-2"
          >
            Watch on YouTube
          </a>
        </p>
      </figcaption>
    </figure>
  );
}

export function ExerciseVideoGroup({ type }: { type: "mobility" | "strengthening" }) {
  const videos =
    type === "mobility"
      ? exerciseVideos.filter((video) => mobilityIds.includes(video.id) && video.name !== "Glute bridge" && video.name !== "Bird-dog")
      : exerciseVideos.filter((video) => strengtheningNames.includes(video.name));

  return (
    <div className="mt-6" aria-label={type === "mobility" ? "Mobility exercise video demonstrations" : "Strengthening exercise video demonstrations"}>
      <h3 className="mb-3 text-lg font-bold text-foreground">Watch the exercise demonstrations</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {videos.map((video) => (
          <ExerciseVideoEmbed key={video.name} video={video} />
        ))}
      </div>
    </div>
  );
}

export function ExerciseVideoLibrary() {
  return (
    <section aria-labelledby="exercise-video-library" className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">
          PainFix exercise library
        </p>
        <h2 id="exercise-video-library" className="mt-2 font-heading text-2xl font-extrabold text-foreground">
          Lower back pain exercise demonstrations
        </h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          Follow the written guidance in each PainFix article alongside these selected demonstrations.
          Videos are educational references, not individual exercise prescriptions. Choose movements
          according to symptoms and clinical assessment.
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {exerciseVideos.map((video) => (
          <ExerciseVideoEmbed key={video.name} video={video} />
        ))}
      </div>
    </section>
  );
}

export function ExerciseVideoLibraryIcon() {
  return <Play className="h-4 w-4" aria-hidden="true" />;
}
