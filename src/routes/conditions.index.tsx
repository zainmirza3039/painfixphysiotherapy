import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { conditions } from "@/data/conditions";
import {
  conditionImages,
  conditionImageAlt,
  conditionImageAltFallback,
  conditionImageFitClass,
} from "@/data/conditionImages";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHero } from "@/components/site/PageHero";
import { PageCTA } from "@/components/site/PageCTA";
import { Reveal } from "@/components/site/Reveal";
import { pageMeta, canonical, breadcrumbLd } from "@/lib/seo";

const TITLE = "Conditions We Treat in Multan | PainFix Physiotherapy Clinic";
const DESCRIPTION =
  "From back pain and sciatica to sports injuries and stroke rehabilitation — explore the conditions we treat with evidence-based physiotherapy in Multan.";

export const Route = createFileRoute("/conditions/")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/conditions" }),
    links: canonical("/conditions"),
    scripts: [
      breadcrumbLd([
        { label: "Home", path: "/" },
        { label: "Conditions", path: "/conditions" },
      ]),
    ],
  }),
  component: ConditionsIndex,
});

function ConditionsIndex() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Conditions We Treat"
        title="Expert Care for a Wide Range of Conditions"
        subtitle="Learn about the conditions we assess and how physiotherapy may support movement, function and recovery."
        primaryAction={{ href: "#condition-list", label: "Browse conditions" }}
        showActions={false}
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Conditions", path: "/conditions" },
        ]}
      />
      <section
        id="condition-list"
        aria-labelledby="condition-list-heading"
        className="py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <h2
              id="condition-list-heading"
              className="font-heading text-2xl font-bold text-foreground sm:text-3xl"
            >
              Choose the condition you want to understand
            </h2>
            <p
              className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              Review common symptoms, possible causes, warning signs and relevant physiotherapy options on each\n              condition page.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {conditions.map((c, i) => (
              <Reveal key={c.slug} anim="up" delay={(i % 3) * 60}>
                <Link
                  to="/conditions/$slug"
                  params={{ slug: c.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-border border-t-2 border-t-brand-green bg-card transition-colors hover:border-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-surface">
                    <img
                      src={conditionImages[c.slug]}
                      alt={conditionImageAlt[c.slug] ?? conditionImageAltFallback(c.title)}
                      loading="lazy"
                      decoding="async"
                      width={700}
                      height={525}
                      className={`h-full w-full ${conditionImageFitClass[c.slug] ?? "object-cover"} motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="font-heading text-lg font-bold text-foreground">{c.title}</h2>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {c.summary}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                      Explore condition{" "}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border bg-surface py-10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm leading-7 text-muted-foreground">
            For general physiotherapy options and clinic information in Multan, visit the PainFix
            homepage.{" "}
            <Link
              to="/"
              className="font-semibold text-primary underline underline-offset-4 hover:text-secondary"
            >
              physiotherapy in Multan
            </Link>{" "}
            for broad physiotherapy searches in Multan.
          </p>
        </div>
      </section>
      <PageCTA />
    </PageLayout>
  );
}
