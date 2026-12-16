import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { conditionMap } from "@/data/conditions";
import {
  conditionImages,
  conditionImageAlt,
  conditionImageAltFallback,
  conditionImageFitClass,
} from "@/data/conditionImages";

type FeaturedCondition = {
  conditionSlug: string;
  title: string;
  description: string;
  action: string;
};

const featuredConditions: FeaturedCondition[] = [
  {
    conditionSlug: "back-pain",
    title: "Kamar Dard (Back Pain)",
    description:
      "Kamar dard, lower-back stiffness aur movement-related limitations in Multan ke liye assessment-led physiotherapy.",
    action: "Back pain treatment in Multan",
  },
  {
    conditionSlug: "neck-pain",
    title: "Gardan Dard (Neck Pain)",
    description:
      "Gardan ki jakran, sar dard aur kandhay ya bazu tak jane wali takleef ka clinical assessment.",
    action: "Neck pain treatment in Multan",
  },
  {
    conditionSlug: "sciatica",
    title: "Sciatica (Kamar Se Tang Tak Dard)",
    description: "Kamar ya hip se tang aur paon tak jane wala dard, jalan, sunpan ya jhanjhanahat.",
    action: "Sciatica treatment in Multan",
  },
  {
    conditionSlug: "slipped-disc",
    title: "Slip Disc (Disc Herniation)",
    description:
      "Disc-related kamar ya gardan ke dard, nerve symptoms aur movement limitations ki assessment.",
    action: "Slip disc physiotherapy in Multan",
  },
  {
    conditionSlug: "knee-pain",
    title: "Ghutnon Ka Dard (Knee Pain)",
    description:
      "Ghutne ke dard, soojan, arthritis aur seedhiyan charhne ya chalne mein mushkil ke liye rehabilitation.",
    action: "Knee pain treatment in Multan",
  },
  {
    conditionSlug: "stroke-rehabilitation",
    title: "Falij (Stroke Rehabilitation)",
    description:
      "Stroke ke baad kamzori, balance, chalne, bazu aur rozmarrah ke kaamon ki task-specific rehabilitation.",
    action: "Stroke rehabilitation in Multan",
  },
];

export function Conditions() {
  return (
    <section
      id="conditions"
      aria-labelledby="home-conditions-heading"
      className="home-section home-discovery-section home-discovery-section--conditions scroll-mt-24 bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="home-discovery-section__header mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="home-eyebrow">
              <span aria-hidden="true" /> Common problems we assess
            </p>
            <h2 id="home-conditions-heading" className="home-section-title mt-4">
              Physiotherapy for Kamar Dard, Gardan Dard & Other Conditions
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
              Multan mein kamar dard, gardan dard, sciatica, slip disc, ghutnon ke dard aur falij ke
              baad rehabilitation ke liye PainFix mein assessment-led physiotherapy. Apni condition
              select karein aur symptoms, treatment options aur warning signs ke bare mein parhein.
              Frozen shoulder aur shoulder pain ke guides bhi available hain.
            </p>
          </div>
          <Link
            to="/conditions"
            className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 border-b border-secondary pb-1 text-sm font-semibold text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            All conditions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-3">
          {featuredConditions.map((featured) => {
            const condition = conditionMap[featured.conditionSlug];
            if (!condition) return null;

            const image = conditionImages[condition.slug];
            const imageAlt =
              conditionImageAlt[condition.slug] ?? conditionImageAltFallback(condition.title);
            const imageFitClass = conditionImageFitClass[condition.slug] ?? "object-cover";

            return (
              <Link
                key={featured.conditionSlug}
                to="/conditions/$slug"
                params={{ slug: featured.conditionSlug }}
                aria-label={`Read about ${featured.title}`}
                className="group home-discovery__card flex h-full min-w-0 flex-col overflow-hidden border border-border bg-card transition-colors hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="home-discovery__media aspect-[16/10] overflow-hidden bg-surface">
                  {image && (
                    <img
                      src={image}
                      alt={imageAlt}
                      loading="lazy"
                      decoding="async"
                      width={700}
                      height={525}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${imageFitClass}`}
                    />
                  )}
                </div>
                <div className="home-discovery__content flex flex-1 flex-col p-3 sm:p-5">
                  <h3 className="home-discovery__title font-heading text-sm font-bold leading-snug text-foreground sm:text-lg">
                    {featured.title}
                  </h3>
                  <p className="home-discovery__description mt-2 flex-1 text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
                    {featured.description}
                  </p>
                  <span className="home-discovery__action mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors group-hover:text-secondary sm:text-sm">
                    {featured.action}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
