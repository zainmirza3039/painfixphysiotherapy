import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { About } from "@/components/site/About";
import { PageCTA } from "@/components/site/PageCTA";
import { PageHero } from "@/components/site/PageHero";
import { PageLayout } from "@/components/site/PageLayout";
import { breadcrumbLd, canonical, pageMeta } from "@/lib/seo";
import { serviceImages } from "@/data/serviceImages";

const TITLE = "About PainFix Physiotherapy Clinic in Multan";
const DESCRIPTION =
  "Meet the team behind PainFix Physiotherapy Clinic in Multan. Learn about our founders, assessment-led approach and physiotherapy and rehabilitation services.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/about" }),
    links: canonical("/about"),
    scripts: [
      breadcrumbLd([
        { label: "Home", path: "/" },
        { label: "About PainFix", path: "/about" },
      ]),
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="About PainFix"
        title="Care shaped around your movement and goals."
        image={serviceImages["manual-therapy"]}
        imageAlt="Physiotherapist providing hands-on manual therapy in a clinical setting"
        subtitle="Physiotherapy and rehabilitation in Multan, with time to understand what has changed and discuss the next steps with you."
        crumbs={[
          { label: "Home", path: "/" },
          { label: "About PainFix", path: "/about" },
        ]}
      />

      <About />

      <section className="border-y border-border bg-surface/40 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
              Why we are here
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Our purpose is to make good rehabilitation understandable and practical.
            </h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              PainFix was established to provide people in Multan with physiotherapy that starts
              with a proper assessment, clear explanations and goals that matter in everyday life.
              We want patients to understand what may be contributing to their difficulty, what
              treatment can realistically help, and how progress will be reviewed.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
              Clinic leadership
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              The people leading PainFix.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              PainFix is led by its founding physiotherapists, with clinical care delivered by a
              team whose profiles outline their qualifications and areas of practice.
            </p>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-2">
            <article className="border border-border bg-card p-6 sm:p-8">
              <p className="text-sm font-semibold text-primary">
                Founder &amp; Head Physiotherapist
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-foreground">
                Dr. Zain Ul Abideen PT
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">Doctor of Physical Therapy (DPT)</p>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                Leads PainFix with a focus on clinical assessment, individualized rehabilitation
                planning and functional goals. His areas of practice include musculoskeletal,
                orthopaedic and neurological rehabilitation, manual therapy and sports-related
                recovery.
              </p>
              <Link
                to="/dr-zain-ul-abideen-pt-multan"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                View clinician profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>

            <article className="border border-border bg-card p-6 sm:p-8">
              <p className="text-sm font-semibold text-primary">
                Co-founder &amp; Clinical Physiotherapist
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-foreground">
                Dr. Jalal Ud Din PT
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Doctor of Physical Therapy (DPT)
              </p>
              <p className="mt-5 text-sm leading-7 text-muted-foreground">
                Helps lead clinical care at PainFix, with a practice focused on exercise therapy,
                neurological and orthopaedic rehabilitation, and individualized treatment planning
                based on each patient's presentation and functional goals.
              </p>
              <Link
                to="/dr-jalal-ud-din-pt-multan"
                className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                View clinician profile <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>

          <div className="mt-7">
            <Link
              to="/our-team"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Meet the full PainFix clinical team
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface/40 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
              How we approach care
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Assessment first. Treatment chosen for the person in front of us.
            </h2>
          </div>
          <div className="mt-9 grid gap-8 md:grid-cols-3">
            <article>
              <p className="text-sm font-bold text-primary">01 / Understand</p>
              <h3 className="mt-3 font-heading text-xl font-bold text-foreground">
                Assess the problem
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                We discuss your symptoms and relevant history, then assess movement, strength and
                the activities that are difficult for you.
              </p>
            </article>
            <article>
              <p className="text-sm font-bold text-primary">02 / Plan</p>
              <h3 className="mt-3 font-heading text-xl font-bold text-foreground">
                Explain your options
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                We explain the findings, agree practical goals and select suitable treatment
                options. You should understand the purpose of your plan.
              </p>
            </article>
            <article>
              <p className="text-sm font-bold text-primary">03 / Progress</p>
              <h3 className="mt-3 font-heading text-xl font-bold text-foreground">
                Treat and reassess
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                When appropriate, care combines hands-on treatment, progressive exercise, movement
                retraining and education. We review your response and adapt the plan.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
              Physiotherapy in Multan
            </p>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Explore care at PainFix.
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Explore our services and condition guides, or contact the clinic to discuss which
              appointment option may suit your needs.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold">
            <Link to="/services" className="text-primary hover:underline">
              Physiotherapy services <ArrowUpRight className="inline h-4 w-4" />
            </Link>
            <Link to="/conditions" className="text-primary hover:underline">
              Conditions we treat <ArrowUpRight className="inline h-4 w-4" />
            </Link>
            <Link to="/home-visit" className="text-primary hover:underline">
              Home physiotherapy in Multan <ArrowUpRight className="inline h-4 w-4" />
            </Link>
            <Link to="/contact" className="text-primary hover:underline">
              Contact PainFix <ArrowUpRight className="inline h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <PageCTA
        title="Have a question about PainFix?"
        subtitle="Talk with the team about our physiotherapy services, clinic information or the next step for your care."
      />
    </PageLayout>
  );
}
