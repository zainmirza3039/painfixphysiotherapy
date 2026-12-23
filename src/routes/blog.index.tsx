import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, Star, Newspaper } from "lucide-react";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHero } from "@/components/site/PageHero";
import { PageCTA } from "@/components/site/PageCTA";
import { Reveal } from "@/components/site/Reveal";
import { BlogCard } from "@/components/site/BlogCard";
import { Newsletter } from "@/components/site/Newsletter";
import { blogCategories, featuredPosts, latestPosts, type BlogPost } from "@/data/blog";
import { listPublishedBlogPosts } from "@/lib/blog.functions";
import { dbPostToBlogPost, mergeBlogPosts } from "@/lib/dbBlog";
import { pageMeta, canonical, breadcrumbLd } from "@/lib/seo";
import { SITE_URL } from "@/components/site/constants";

export const Route = createFileRoute("/blog/")({
  head: () => {
    const path = "/blog";
    return {
      meta: pageMeta({
        title: "Physiotherapy Blog | Expert Health Advice — PainFix Multan",
        description:
          "Evidence-based physiotherapy articles from PainFix Physiotherapy Clinic, Multan — back pain, sciatica, sports injuries, exercises, recovery tips and more.",
        path,
      }),
      links: canonical(path),
      scripts: [
        breadcrumbLd([
          { label: "Home", path: "/" },
          { label: "Blog", path },
        ]),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "PainFix Physiotherapy Blog",
            description:
              "Evidence-based physiotherapy articles from PainFix Physiotherapy Clinic, Multan.",
            url: `${SITE_URL}${path}`,
            publisher: { "@type": "MedicalClinic", name: "PainFix Physiotherapy Clinic" },
          }),
        },
      ],
    };
  },
  loader: async () => {
    try {
      const rows = await listPublishedBlogPosts();
      return { dbPosts: rows.map(dbPostToBlogPost) };
    } catch {
      return { dbPosts: [] as BlogPost[] };
    }
  },
  component: BlogIndex,
});

function BlogIndex() {
  const { dbPosts } = Route.useLoaderData();
  const [query, setQuery] = useState("");
  const all = useMemo(() => mergeBlogPosts(latestPosts(), dbPosts), [dbPosts]);
  const featured = featuredPosts().slice(0, 3);
  const featuredSlugs = new Set(featured.map((post) => post.slug));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [query, all]);
  const latest = query ? filtered : filtered.filter((post) => !featuredSlugs.has(post.slug));

  return (
    <PageLayout>
      <PageHero
        eyebrow="Physiotherapy Blog"
        title="Expert Physiotherapy Advice & Recovery Guides"
        subtitle="Evidence-based articles on pain relief, injury recovery and healthy movement — written and reviewed by our physiotherapists in Multan."
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Blog", path: "/blog" },
        ]}
        showActions={false}
      />

      <section className="clinical-blog-index py-10 sm:py-14">
        <div className="clinical-blog-index__inner mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search */}
          <div className="mx-auto max-w-xl">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles (e.g. back pain, sciatica, neck)…"
                className="clinical-blog-search w-full rounded-xl border border-border bg-card py-3.5 pl-11 pr-4 text-sm shadow-soft outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {blogCategories.map((c) => (
              <Link
                key={c.slug}
                to="/blog/category/$category"
                params={{ category: c.slug }}
                className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-foreground/80 transition-colors hover:border-primary hover:text-primary"
              >
                {c.name}
              </Link>
            ))}
          </div>

          {!query && (
            <section
              className="mx-auto mt-10 max-w-5xl rounded-xl border border-border bg-surface p-6"
              aria-labelledby="popular-clinical-pathways"
            >
              <h2
                id="popular-clinical-pathways"
                className="font-heading text-xl font-bold text-foreground"
              >
                Explore Clinical Guides
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Start with a focused guide, then follow related service and condition pages for
                practical next steps.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a
                  href="/blog/is-hijama-safe-benefits-and-precautions"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Hijama safety, risks and precautions
                </a>
                <a
                  href="/blog/can-physiotherapy-avoid-surgery"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  When physiotherapy may help avoid surgery
                </a>
                <a
                  href="/blog/acl-rehabilitation"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  ACL rehabilitation after surgery
                </a>
                <a
                  href="/blog/sports-injury-recovery"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Sports injury recovery and return to sport
                </a>
                <a
                  href="/blog/improve-athletic-performance-physiotherapy"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Sports performance and injury prevention
                </a>
                <a
                  href="/blog/kamar-dard-vs-sciatica-slipped-disc-nishaniyan"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Low back pain, sciatica and slipped disc differences
                </a>
                <a
                  href="/blog/office-back-pain-movement-breaks-multan"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Movement breaks for office-related back pain
                </a>
                <a
                  href="/blog/physiotherapy-for-elderly"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Physiotherapy for older adults
                </a>
                <a
                  href="/blog/postnatal-physiotherapy"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Postnatal physiotherapy and return to activity
                </a>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Looking for supervised care?{" "}
                <a
                  href="/services"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Explore PainFix physiotherapy services
                </a>
                .
              </p>
            </section>
          )}
          {!query && (
            <section
              className="mx-auto mt-8 max-w-5xl border-y border-border py-6"
              aria-labelledby="guided-fitness-programmes"
            >
              <h2
                id="guided-fitness-programmes"
                className="font-heading text-xl font-bold text-foreground"
              >
                Guided fitness and recovery programmes
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Alongside our clinical articles, explore structured physiotherapist-designed
                programmes for mobility, back-pain recovery, and sustainable activity.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
                <Link to="/fitness-resources" className="text-primary underline underline-offset-4">
                  Free fitness and exercise resources
                </Link>
                <Link to="/fitness/$slug" params={{ slug: "30-day-mobility" }} className="text-primary underline underline-offset-4">
                  30-day mobility programme
                </Link>
                <Link to="/fitness/$slug" params={{ slug: "4-week-weight-management" }} className="text-primary underline underline-offset-4">
                  4-week weight management programme
                </Link>
                <Link to="/fitness/$slug" params={{ slug: "cool-down-guide" }} className="text-primary underline underline-offset-4">
                  Cool-down and recovery guide
                </Link>
                <Link to="/fitness/$slug" params={{ slug: "back-pain-recovery" }} className="text-primary underline underline-offset-4">
                  Back-pain recovery programme
                </Link>
              </div>
            </section>
          )}
          {/* Featured (hidden while searching) */}
          {!query && featured.length > 0 && (
            <div className="mt-14">
              <h2 className="flex items-center gap-2 font-heading text-2xl font-extrabold text-foreground">
                <Star className="h-5 w-5 text-secondary" /> Featured Articles
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {featured.map((p, i) => (
                  <Reveal key={p.slug} anim="up" delay={i * 70}>
                    <BlogCard post={p} />
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_320px]">
            {/* Latest / results */}
            <div>
              <h2 className="flex items-center gap-2 font-heading text-2xl font-extrabold text-foreground">
                <Newspaper className="h-5 w-5 text-primary" />
                {query ? `Results (${filtered.length})` : "Latest Articles"}
              </h2>
              {latest.length === 0 ? (
                <p className="mt-6 text-muted-foreground">
                  No articles match your search. Try another term.
                </p>
              ) : (
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {latest.map((p, i) => (
                    <Reveal key={p.slug} anim="up" delay={i * 50}>
                      <BlogCard post={p} />
                    </Reveal>
                  ))}
                </div>
              )}
            </div>

            {/* Keep the newsletter as the only sidebar module; article links are listed once above. */}
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <Newsletter />
            </aside>
          </div>
        </div>
      </section>

      <PageCTA />
    </PageLayout>
  );
}
