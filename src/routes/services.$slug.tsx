import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import {
  CheckCircle2,
  Sparkles,
  ClipboardList,
  Wrench,
  BookOpen,
  ShieldAlert,
  Users,
} from "lucide-react";
import { getService, type Service } from "@/data/services";
import { serviceImages, serviceImageAlt, serviceImageAltFallback } from "@/data/serviceImages";
import {
  whoCanBenefit,
  relatedConditionsForService,
  relatedArticlesForService,
} from "@/data/serviceExtras";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHero } from "@/components/site/PageHero";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { PageCTA } from "@/components/site/PageCTA";
import { RelatedServices } from "@/components/site/RelatedServices";
import { RelatedConditions } from "@/components/site/RelatedConditions";
import { RelatedArticles } from "@/components/site/RelatedArticles";
import { Reveal } from "@/components/site/Reveal";
import { pageMeta, canonical, breadcrumbLd, faqLd } from "@/lib/seo";
import { SITE_URL } from "@/components/site/constants";
import { SERVICE_FEES } from "@/data/serviceFees";
import type { BlogPost } from "@/data/blog";
import { listPublishedBlogPosts } from "@/lib/blog.functions";
import { dbPostToBlogPost } from "@/lib/dbBlog";

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    // Return only serializable data — the service object contains a lucide icon component.
    let cmsPosts: BlogPost[] = [];
    try {
      cmsPosts = (await listPublishedBlogPosts()).map(dbPostToBlogPost);
    } catch {
      // Static related articles remain available if the CMS is temporarily unavailable.
    }
    const serviceCategories: Record<string, string[]> = {
      "sports-rehabilitation": ["sports-injuries"],
      "post-surgical-rehabilitation": ["knee-pain", "recovery-tips"],
      "exercise-therapy": ["knee-pain", "sports-injuries", "patient-education"],
      "pain-management": ["patient-education", "neck-pain", "back-pain"],
      "manual-therapy": ["neck-pain", "back-pain", "knee-pain"],
      "home-physiotherapy": ["recovery-tips", "stroke-rehabilitation", "womens-health"],
      "stroke-rehabilitation": ["stroke-rehabilitation"],
    };
    const categories = serviceCategories[service.slug] ?? [];
    const cmsRelatedPosts = cmsPosts
      .filter((post) => categories.includes(post.category) || post.tags.includes(service.slug))
      .slice(0, 3);
    return { slug: service.slug, cmsRelatedPosts };
  },
  head: ({ params, loaderData }) => {
    const service = loaderData ? getService(loaderData.slug) : undefined;
    if (!service) {
      return {
        meta: [{ title: "Service Not Found — PainFix" }, { name: "robots", content: "noindex" }],
      };
    }
    const path = `/services/${params.slug}`;
    return {
      meta: pageMeta({
        title: service.metaTitle,
        description: service.metaDescription,
        path,
        image: serviceImages[service.slug],
        imageAlt: serviceImageAlt[service.slug] ?? serviceImageAltFallback(service.title),
      }),
      links: canonical(path),
      scripts: [
        breadcrumbLd([
          { label: "Home", path: "/" },
          { label: "Services", path: "/services" },
          { label: service.title, path },
        ]),
        faqLd(service.faqs),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalTherapy",
            name: service.title,
            description: service.metaDescription,
            url: `${SITE_URL}${path}`,
            provider: { "@type": "MedicalClinic", name: "PainFix Physiotherapy Clinic" },
          }),
        },
      ],
    };
  },
  notFoundComponent: ServiceNotFound,
  component: ServiceDetail,
});

function ServiceNotFound() {
  return (
    <PageLayout>
      <section className="mx-auto max-w-3xl px-4 py-40 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-foreground">Service not found</h1>
        <p className="mt-3 text-muted-foreground">This service page doesn't exist.</p>
        <Link
          to="/services"
          className="mt-6 inline-flex rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          View all services
        </Link>
      </section>
    </PageLayout>
  );
}

function ServiceDetail() {
  const { slug, cmsRelatedPosts } = Route.useLoaderData();
  const service = getService(slug) as Service;
  const Icon = service.icon;
  const image = serviceImages[service.slug];
  const imageAlt = serviceImageAlt[service.slug] ?? serviceImageAltFallback(service.title);
  const benefitAudience = whoCanBenefit[service.slug] ?? [];
  const relatedConditionSlugs = relatedConditionsForService(service.slug);
  const staticRelatedPosts = relatedArticlesForService(service.slug);
  const relatedPosts = [...staticRelatedPosts, ...cmsRelatedPosts]
    .filter(
      (post, index, posts) =>
        posts.findIndex((candidate) => candidate.slug === post.slug) === index,
    )
    .slice(0, 3);

  return (
    <PageLayout>
      <PageHero
        eyebrow="Physiotherapy Service"
        title={service.title}
        subtitle={service.tagline}
        icon={<Icon className="h-8 w-8" />}
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Services", path: "/services" },
          { label: service.title, path: `/services/${service.slug}` },
        ]}
      />

      {/* Overview */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal anim="left">
              <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                Overview
              </h2>
              <div className="mt-5 space-y-4">
                {service.overview.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-muted-foreground">
                    {p}
                  </p>
                ))}
              </div>
            </Reveal>
            {image && (
              <Reveal anim="right">
                <div className="overflow-hidden rounded-xl border border-border shadow-card">
                  <img
                    src={image}
                    alt={imageAlt}
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={600}
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {service.slug === "exercise-therapy" && (
        <section className="pb-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-sm text-muted-foreground">
              Looking for local clinical care? Visit PainFix, your{" "}
              <Link to="/" className="font-semibold text-primary underline underline-offset-4">
                physiotherapist in Multan
              </Link>
              , to explore the clinic, clinicians and appointment options.
            </p>
          </div>
        </section>
      )}
      {service.slug === "hijama-cupping-therapy" && (
        <section className="pb-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="border-l-4 border-secondary bg-surface p-6 sm:p-8">
              <h2 className="font-heading text-xl font-bold text-foreground">
                Looking for Hijama in Multan?
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                Check the local appointment page for PainFix's Multan location, current
                availability, practitioner-training confirmation, hygiene questions and booking
                information.
              </p>
              <a
                href="/hijama-cupping-therapy-multan"
                className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4"
              >
                Hijama in Multan: location and appointments <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Who Can Benefit */}
      {benefitAudience.length > 0 && (
        <section className="bg-surface py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="flex items-center justify-center gap-2 text-center font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
              <Users className="h-6 w-6 text-primary" /> Who Can Benefit
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefitAudience.map((b, i) => (
                <Reveal key={b} anim="up" delay={i * 60}>
                  <div className="flex h-full items-start gap-3 rounded-[1.5rem] border border-border bg-card p-6 shadow-soft">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                    <span className="text-sm leading-relaxed text-foreground">{b}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Conditions + Benefits */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal anim="left">
            <div className="rounded-xl border border-border bg-card p-8 shadow-soft">
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                <ClipboardList className="h-5 w-5 text-primary" />{" "}
                {service.conditionsLabel ?? "Conditions Treated"}
              </h2>
              <ul className="mt-5 space-y-3">
                {service.conditionsTreated.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal anim="right">
            <div className="rounded-xl border border-border bg-card p-8 shadow-soft">
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                <Sparkles className="h-5 w-5 text-primary" /> Benefits
              </h2>
              <ul className="mt-5 space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" /> {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Treatment Process */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
            Treatment Process
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <Reveal key={step.title} anim="up" delay={i * 70}>
                <div className="hover-lift h-full rounded-xl border border-border bg-card p-6 shadow-soft">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 font-heading text-lg font-bold text-primary">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-heading font-bold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Evidence & Safety */}
      {((service.evidence && service.evidence.length > 0) ||
        (service.contraindications && service.contraindications.length > 0)) && (
        <section className="bg-surface py-14 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            {service.evidence && service.evidence.length > 0 && (
              <Reveal anim="left">
                <div className="h-full rounded-xl border border-border bg-card p-8 shadow-soft">
                  <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                    <BookOpen className="h-5 w-5 text-primary" /> Evidence &amp; Our Approach
                  </h2>
                  <div className="mt-5 space-y-4">
                    {service.evidence.map((p) => (
                      <p key={p} className="text-sm leading-relaxed text-muted-foreground">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
            {service.contraindications && service.contraindications.length > 0 && (
              <Reveal anim="right">
                <div className="h-full rounded-xl border border-border bg-card p-8 shadow-soft">
                  <h2 className="flex items-center gap-2 font-heading text-xl font-bold text-foreground">
                    <ShieldAlert className="h-5 w-5 text-secondary" /> When to Avoid / Tell Us
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {service.contraindications.map((c) => (
                      <li key={c} className="flex items-start gap-3 text-sm text-foreground">
                        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-secondary" /> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* Equipment */}
      {service.equipment && service.equipment.length > 0 && (
        <section className="bg-surface py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="flex items-center justify-center gap-2 text-center font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
              <Wrench className="h-6 w-6 text-primary" /> Equipment Used
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {service.equipment.map((e) => (
                <span
                  key={e}
                  className="rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-foreground shadow-soft"
                >
                  {e}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-10">
            <FaqAccordion faqs={service.faqs} />
          </div>
        </div>
      </section>

      {service.slug === "home-physiotherapy" && (
        <section className="bg-surface py-14 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-border bg-card p-7 shadow-soft sm:p-9">
              <h2 className="font-heading text-2xl font-extrabold text-foreground">
                Request Home Physiotherapy in Multan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Home visits are arranged after confirming your address, clinical needs and
                appointment availability. The current home-visit fee is{" "}
                <strong className="font-semibold text-foreground">
                  {SERVICE_FEES.homeVisit.displayPrice}
                </strong>{" "}
                and includes one treatment session and travel.
              </p>
              <Link
                to="/home-visit"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Check Availability &amp; Request a Visit
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <PageCTA />
      <RelatedServices slugs={service.related} />
      <RelatedConditions slugs={relatedConditionSlugs} />
      <RelatedArticles posts={relatedPosts} />
    </PageLayout>
  );
}
