import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { conditionMap } from "@/data/conditions";
import {
  conditionImages,
  conditionImageAlt,
  conditionImageAltFallback,
  conditionImageFitClass,
} from "@/data/conditionImages";
import { HomeCardCarousel } from "./HomeCardCarousel";

type FeaturedCondition = {
  conditionSlug: string;
  title: string;
  description?: string;
  action?: string;
};

const featuredConditions: FeaturedCondition[] = [
  {
    conditionSlug: "back-pain",
    title: "Lower Back Pain",
    description:
      "Assessment and rehabilitation for back pain, stiffness and movement-related limitations in Multan.",
    action: "Back pain treatment in Multan",
  },
  {
    conditionSlug: "neck-pain",
    title: "Neck Pain",
    description: "Care for neck pain, stiffness and difficulty turning or moving the head.",
  },
  {
    conditionSlug: "sciatica",
    title: "Sciatica",
    description:
      "Assessment-led care for pain, tingling or altered sensation travelling into the leg.",
  },
  {
    conditionSlug: "slipped-disc",
    title: "Slip Disc / Disc Herniation",
    description:
      "Guidance for suspected disc-related symptoms, nerve irritation and safe rehabilitation.",
  },
  {
    conditionSlug: "knee-pain",
    title: "Knee Pain & Osteoarthritis",
    description:
      "Rehabilitation for knee pain, arthritis-related symptoms and reduced walking capacity.",
  },
  {
    conditionSlug: "frozen-shoulder",
    title: "Frozen Shoulder",
    description: "Individualised care for shoulder pain and progressive restriction of movement.",
  },
  {
    conditionSlug: "shoulder-pain",
    title: "Shoulder Pain",
    description: "Assessment of shoulder pain affecting reaching, lifting and everyday activities.",
  },
  {
    conditionSlug: "plantar-fasciitis",
    title: "Heel Pain / Plantar Fasciitis",
    description:
      "Care for heel and plantar foot pain that can make standing and walking difficult.",
  },
  {
    conditionSlug: "sports-injuries",
    title: "Sports & Ankle Injuries",
    description:
      "Rehabilitation after common sports injuries, sprains and activity-related strains.",
  },
  {
    conditionSlug: "stroke-rehabilitation",
    title: "Stroke Rehabilitation",
    description:
      "Task-specific rehabilitation to improve mobility, balance and everyday function after stroke.",
  },
  {
    conditionSlug: "cervical-radiculopathy",
    title: "Cervical Radiculopathy",
    description:
      "Assessment and rehabilitation for neck-related arm pain, tingling or neurological symptoms.",
  },
  {
    conditionSlug: "post-surgical-rehabilitation",
    title: "Post-Surgical Rehabilitation",
    description:
      "Progressive rehabilitation following surgery, guided by the procedure and recovery stage.",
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
              <span aria-hidden="true" /> Find a starting point
            </p>
            <h2 id="home-conditions-heading" className="home-section-title mt-4">
              Conditions We Treat
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Looking for back pain physiotherapy, sciatica treatment, knee or neck pain
              rehabilitation, frozen shoulder care, slipped-disc rehabilitation or stroke
              physiotherapy in Multan? Explore our condition guides below. PainFix plans care around
              your assessment, clinical findings and recovery goals.
            </p>
          </div>
          <Link
            to="/conditions"
            className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 border-b border-secondary pb-1 text-sm font-semibold text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Browse all conditions <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <HomeCardCarousel
          label="Conditions treated at PainFix"
          pauseLabel="conditions"
          className="painfix-card-slider--reverse"
          direction="rtl"
        >
          {featuredConditions.map((featured, index) => {
            const condition = conditionMap[featured.conditionSlug];
            if (!condition) return null;

            const image = conditionImages[condition.slug];
            const imageAlt =
              conditionImageAlt[condition.slug] ?? conditionImageAltFallback(condition.title);
            const imageFitClass = conditionImageFitClass[condition.slug] ?? "object-cover";

            return (
              <div
                key={featured.conditionSlug}
                className="painfix-card-slider__slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${featuredConditions.length}`}
              >
                <Link
                  to="/conditions/$slug"
                  params={{ slug: featured.conditionSlug }}
                  aria-label={`Learn more about ${featured.title}`}
                  className="group home-discovery__card painfix-card-slider__card flex h-full flex-col overflow-hidden border border-border bg-card transition-colors hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <div className="home-discovery__media aspect-[16/9] overflow-hidden bg-surface">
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
                      {featured.action ?? "Learn More"}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </HomeCardCarousel>
      </div>
    </section>
  );
}
