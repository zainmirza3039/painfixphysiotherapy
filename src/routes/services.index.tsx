import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { services } from "@/data/services";
import { clinicServiceLinks } from "@/data/clinicServiceLinks";
import { wellnessCards } from "@/data/wellnessCards";
import { WHATSAPP_CONSULT_URL } from "@/components/site/constants";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHero } from "@/components/site/PageHero";
import { PageCTA } from "@/components/site/PageCTA";
import { Reveal } from "@/components/site/Reveal";
import { pageMeta, canonical, breadcrumbLd } from "@/lib/seo";
import { serviceImages } from "@/data/serviceImages";

const TITLE = "Physiotherapy Services in Multan | PainFix Clinic";
const DESCRIPTION =
  "Explore physiotherapy services in Multan for pain, injuries, mobility and recovery. Book an assessment at PainFix Physiotherapy Clinic.";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/services" }),
    links: canonical("/services"),
    scripts: [
      breadcrumbLd([
        { label: "Home", path: "/" },
        { label: "Services", path: "/services" },
      ]),
    ],
  }),
  component: ServicesIndex,
});

function ServicesIndex() {
  return (
    <PageLayout>
      <PageHero
        eyebrow="Our Services"
        title="Physiotherapy Services in Multan"
        image={serviceImages["exercise-therapy"]}
        imageAlt="Physiotherapist guiding a patient through a supervised therapeutic exercise"
        subtitle="Assessment-led physiotherapy for pain, injury, mobility and recovery. Your plan may combine hands-on care, progressive exercise and practical guidance based on your condition and goals."
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Services", path: "/services" },
        ]}
      />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal key={service.slug} anim="up" delay={(i % 3) * 70}>
                <article className="group relative flex h-full flex-col rounded-lg border border-border border-t-2 border-t-brand-green bg-card p-6 transition-colors hover:border-secondary/60 hover:bg-accent/20 focus-within:ring-2 focus-within:ring-primary/50">
                  <div className="mb-4 aspect-[4/3] overflow-hidden rounded-md bg-surface">
                    {serviceImages[service.slug] ? (
                      <img
                        src={serviceImages[service.slug]}
                        alt={`${service.title} treatment at PainFix Physiotherapy Clinic in Multan`}
                        width={700}
                        height={525}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="grid h-full place-items-center text-sm font-medium text-muted-foreground">
                        {service.title}
                      </div>
                    )}
                  </div>
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary/12 text-secondary">
                    <service.icon className="h-7 w-7" />
                  </span>
                  <h2 className="mt-5 font-heading text-xl font-bold text-foreground">
                    {service.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.tagline}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    {service.slug === "home-physiotherapy" ? (
                      <Link
                        to="/home-visit"
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-primary/25 px-4 py-2 text-sm font-semibold text-primary transition-colors after:absolute after:inset-0 after:rounded-lg after:content-[''] hover:border-primary hover:bg-primary hover:text-primary-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        aria-label={`Learn more about ${service.title}`}
                      >
                        Learn More <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                      </Link>
                    ) : (
                      <Link
                        to="/services/$slug"
                        params={{ slug: service.slug }}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-primary/25 px-4 py-2 text-sm font-semibold text-primary transition-colors after:absolute after:inset-0 after:rounded-lg after:content-[''] hover:border-primary hover:bg-primary hover:text-primary-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        aria-label={`Learn more about ${service.title}`}
                      >
                        Learn More <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                      </Link>
                    )}
                    <a
                      href={WHATSAPP_CONSULT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 inline-flex min-h-11 items-center gap-1.5 rounded-md bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90"
                      aria-label={`Ask about ${service.title} on WhatsApp`}
                    >
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}

            {/* Wellness offerings on their own routes (Fitness, Diet Plans). */}
            {wellnessCards.map((c, i) => (
              <Reveal key={c.to} anim="up" delay={((services.length + i) % 3) * 70}>
                <article className="group relative flex h-full flex-col rounded-lg border border-border border-t-2 border-t-brand-green bg-card p-6 transition-colors hover:border-secondary/60 hover:bg-accent/20 focus-within:ring-2 focus-within:ring-primary/50">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-secondary/12 text-secondary">
                      <c.icon className="h-7 w-7" />
                    </span>
                    {c.badge && (
                      <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                        {c.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-5 font-heading text-xl font-bold text-foreground">{c.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {c.tagline}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <Link
                      to={c.to}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-primary/25 px-4 py-2 text-sm font-semibold text-primary transition-colors after:absolute after:inset-0 after:rounded-lg after:content-[''] hover:border-primary hover:bg-primary hover:text-primary-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      aria-label={`Learn more about ${c.title}`}
                    >
                      Learn More <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    </Link>
                    <a
                      href={WHATSAPP_CONSULT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 inline-flex min-h-11 items-center gap-1.5 rounded-md bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90"
                      aria-label={`Ask about ${c.title} on WhatsApp`}
                    >
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border bg-surface py-10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm leading-7 text-muted-foreground">
            Looking for a physiotherapist in Multan? Visit our homepage for clinic information,
            local physiotherapy options and appointment details.{" "}
            <Link
              to="/"
              className="font-semibold text-primary underline underline-offset-4 hover:text-secondary"
            >
              Physiotherapy in Multan
            </Link>{" "}
            page.
          </p>
        </div>
      </section>
      <section className="border-t border-border py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-secondary">
              Services and conditions
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
              Find the right physiotherapy service
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Explore the treatment and condition pages that correspond to PainFix's listed
              services. Each link opens the most relevant existing page.
            </p>
          </div>
          <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {clinicServiceLinks.map((item) => (
              <li key={item.label} className="border-b border-border pb-4">
                {item.kind === "service" ? (
                  <Link
                    to="/services/$slug"
                    params={{ slug: item.slug }}
                    className="inline-flex items-center gap-2 font-semibold text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary"
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
                  </Link>
                ) : item.kind === "condition" ? (
                  <Link
                    to="/conditions/$slug"
                    params={{ slug: item.slug }}
                    className="inline-flex items-center gap-2 font-semibold text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary"
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
                  </Link>
                ) : (
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-2 font-semibold text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary"
                  >
                    {item.label}
                    <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" />
                  </Link>
                )}
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <PageCTA />
    </PageLayout>
  );
}
