import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
  Clock,
  CheckCircle2,
  Facebook,
  MessageCircle,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Activity,
  AlertCircle,
  BookOpen,
  Dumbbell,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import {
  getPost,
  readingMinutes,
  relatedPosts as getStaticRelatedPosts,
  blogPosts,
  blogCategoryMap,
  type BlogPost,
} from "@/data/blog";
import { getTeamMember } from "@/data/team";
import { serviceMap } from "@/data/services";
import { conditionMap } from "@/data/conditions";
import { getPublishedBlogPostBySlug, listPublishedBlogPosts } from "@/lib/blog.functions";
import { mergeBlogPosts } from "@/lib/dbBlog";
import { dbPostToBlogPost } from "@/lib/dbBlog";
import { getBlogVisual } from "@/data/blogImages";
import { getClinicalSourcesForArticle } from "@/data/clinical-sources";
import { PageLayout } from "@/components/site/PageLayout";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { AuthorCard } from "@/components/site/AuthorCard";
import { LowerBackExerciseGallery } from "@/components/site/LowerBackExerciseGallery";
import {
  ArticleExerciseVideos,
  ExerciseVideoGroup,
  getExerciseVideosForArticle,
} from "@/components/site/ExerciseVideoLibrary";
import { Reveal } from "@/components/site/Reveal";
import { pageMeta, canonical, breadcrumbLd, faqLd } from "@/lib/seo";
import {
  SITE_URL,
  WHATSAPP_URL,
  WHATSAPP_CONSULT_URL,
  PHONE_TEL,
  PHONE_DISPLAY,
  MAP_DIRECTIONS_URL,
} from "@/components/site/constants";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    let post = getPost(params.slug);
    let dbPosts: BlogPost[] = [];
    try {
      const rows = await listPublishedBlogPosts();
      dbPosts = rows.map(dbPostToBlogPost);
      const matchingCmsPost = dbPosts.find((candidate) => candidate.slug === params.slug);
      if (matchingCmsPost) post = matchingCmsPost;
    } catch {
      // Keep static article access available if the CMS is temporarily unavailable.
    }
    if (!post) {
      try {
        const row = await getPublishedBlogPostBySlug({ data: { slug: params.slug } });
        if (row) post = dbPostToBlogPost(row);
      } catch {
        // ignore and 404 below
      }
    }
    if (!post) throw notFound();

    const candidates = mergeBlogPosts(blogPosts, dbPosts).filter(
      (candidate) => candidate.slug !== post!.slug,
    );
    const related = candidates
      .map((candidate) => {
        const sharedTags = candidate.tags.filter((tag) =>
          post!.tags.some((postTag) => postTag.toLowerCase() === tag.toLowerCase()),
        ).length;
        const sharesCondition = candidate.relatedConditions.some((condition) =>
          post!.relatedConditions.includes(condition),
        );
        const sharesService = candidate.relatedServices.some((service) =>
          post!.relatedServices.includes(service),
        );
        const score =
          (candidate.category === post!.category ? 4 : 0) +
          sharedTags * 2 +
          (sharesCondition ? 2 : 0) +
          (sharesService ? 2 : 0);
        return { candidate, score };
      })
      .filter(({ score }) => score > 0)
      .sort(
        (a, b) => b.score - a.score || +new Date(b.candidate.date) - +new Date(a.candidate.date),
      )
      .slice(0, 3)
      .map(({ candidate }) => candidate);

    return {
      post,
      relatedPosts: related.length ? related : getStaticRelatedPosts(post, 3),
    };
  },

  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Article Not Found — PainFix" }, { name: "robots", content: "noindex" }],
      };
    }
    const post = loaderData.post;
    const path = `/blog/${params.slug}`;
    const reviewerKey = post.medicalReviewerKey;
    const reviewer =
      reviewerKey && reviewerKey !== post.authorKey ? getTeamMember(reviewerKey) : undefined;
    const socialVisual = getBlogVisual(post.category, post.heroImage, post.slug);
    const clinicalSources = getClinicalSourcesForArticle(post.slug);
    return {
      meta: pageMeta({
        title: post.seoTitle,
        description: post.metaDescription,
        path,
        type: "article",
        image: socialVisual.src,
        imageAlt: socialVisual.alt,
      }),
      links: canonical(path),
      scripts: [
        breadcrumbLd([
          { label: "Home", path: "/" },
          { label: "Blog", path: "/blog" },
          { label: post.title, path },
        ]),
        faqLd(post.faqs),
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${SITE_URL}${path}#article`,
            headline: post.title,
            description: post.metaDescription,
            datePublished: post.date,
            dateModified: post.updated,
            url: `${SITE_URL}${path}`,
            mainEntityOfPage: `${SITE_URL}${path}`,
            author:
              post.source === "cms"
                ? post.authorName
                  ? { "@type": "Person", name: post.authorName }
                  : { "@type": "Organization", name: "PainFix Physiotherapy Clinic" }
                : (() => {
                    const staticAuthor = getTeamMember(post.authorKey);
                    return staticAuthor
                      ? {
                          "@type": "Person",
                          "@id": `${SITE_URL}/${staticAuthor.slug}#person`,
                          name: staticAuthor.fullName,
                          url: `${SITE_URL}/${staticAuthor.slug}`,
                          jobTitle: staticAuthor.role,
                          description: staticAuthor.credentials,
                        }
                      : { "@type": "Organization", name: "PainFix Physiotherapy Clinic" };
                  })(),
            reviewedBy: reviewer
              ? {
                  "@type": "Person",
                  "@id": `${SITE_URL}/${reviewer.slug}#person`,
                  name: reviewer.fullName,
                  url: `${SITE_URL}/${reviewer.slug}`,
                  jobTitle: reviewer.role,
                }
              : undefined,
            ...(clinicalSources.length
              ? {
                  citation: clinicalSources.map((source) => ({
                    "@type": "CreativeWork",
                    name: source.title,
                    url: source.url,
                  })),
                }
              : {}),
            publisher: {
              "@type": "MedicalClinic",
              "@id": `${SITE_URL}/#clinic`,
              name: "PainFix Physiotherapy Clinic",
              url: SITE_URL,
              address: {
                "@type": "PostalAddress",
                addressLocality: "Multan",
                addressRegion: "Punjab",
                addressCountry: "PK",
              },
            },
          }),
        },
      ],
    };
  },
  notFoundComponent: BlogNotFound,
  component: BlogArticle,
});

function ArticleSectionIcon({ heading }: { heading: string }) {
  const label = heading.toLowerCase();
  const Icon = /symptom|warning|red flag|when to seek|urgent/.test(label)
    ? AlertCircle
    : /cause|mechanism|anatomy|nerve|joint/.test(label)
      ? Activity
      : /exercise|movement|stretch|strength|rehabilitation/.test(label)
        ? Dumbbell
        : /treatment|physiotherapy|assessment|therapy/.test(label)
          ? Stethoscope
          : /prevention|protect|safety/.test(label)
            ? ShieldCheck
            : /recovery|healing|progress/.test(label)
              ? TrendingUp
              : /pain|health|condition/.test(label)
                ? HeartPulse
                : BookOpen;
  return <Icon className="clinical-article-section__icon" aria-hidden="true" />;
}

function BlogNotFound() {
  return (
    <PageLayout>
      <section className="mx-auto max-w-3xl px-4 py-40 text-center">
        <h1 className="font-heading text-3xl font-extrabold text-foreground">Article not found</h1>
        <p className="mt-3 text-muted-foreground">This article doesn't exist or has moved.</p>
        <Link
          to="/blog"
          className="mt-6 inline-flex rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Back to blog
        </Link>
      </section>
    </PageLayout>
  );
}

function renderInlineLinks(value: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(value)) !== null) {
    const [, label, href] = match;
    const isInternal = href.startsWith("/") && !href.startsWith("//");
    const isExternal = href.startsWith("https://");
    if (!isInternal && !isExternal) continue;

    if (match.index > lastIndex) parts.push(value.slice(lastIndex, match.index));
    parts.push(
      <a
        key={`inline-link-${key++}`}
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="font-semibold text-primary underline underline-offset-4"
      >
        {label}
      </a>,
    );
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < value.length) parts.push(value.slice(lastIndex));
  return parts.length ? parts : [value];
}

function BlogArticle() {
  const { post, relatedPosts: related } = Route.useLoaderData();
  const cat = blogCategoryMap[post.category];
  const services = post.relatedServices.map((s) => serviceMap[s]).filter(Boolean);
  const conditions = post.relatedConditions.map((c) => conditionMap[c]).filter(Boolean);
  const shareUrl = `${SITE_URL}/blog/${post.slug}`;
  const visual = getBlogVisual(post.category, post.heroImage, post.slug);
  const clinicalSources = getClinicalSourcesForArticle(post.slug);
  const articleExerciseVideos = getExerciseVideosForArticle(
    post.slug,
    post.category,
    [post.title, ...post.tags, ...post.sections.map((section) => section.heading ?? "")].join(" "),
  );
  const exerciseSectionIndex = post.sections.findIndex((section) =>
    /exercise|rehab|mobility|strength|movement|balance|stretch|activity/i.test(
      section.heading ?? "",
    ),
  );
  const articleWhatsAppUrl =
    post.slug === "best-exercises-for-lower-back-pain"
      ? `${WHATSAPP_URL}?text=${encodeURIComponent(
          "Assalamu alaikum PainFix. Main ne aapki kamar dard ki exercise guide dekhi hai. Mujhe lower back pain ke liye guidance chahiye. Dard kab se hai: __. Kya dard sirf kamar mein hai ya tang mein bhi jata hai: __. Kya mujhe physiotherapy assessment book karwana chahiye?",
        )}`
      : WHATSAPP_CONSULT_URL;
  const searchIntentLinks = (() => {
    switch (post.slug) {
      case "kamar-dard-kab-serious-hota-hai":
        return [
          {
            targetSlug: "best-exercises-for-lower-back-pain",
            anchorText: "kamar exercise",
          },
          {
            targetSlug: "kamar-dard-vs-sciatica-slipped-disc-nishaniyan",
            anchorText: "kamar dard aur sciatica ka farq",
          },
        ];
      case "kamar-dard-vs-sciatica-slipped-disc-nishaniyan":
        return [
          {
            targetSlug: "best-exercises-for-lower-back-pain",
            anchorText: "kamar dard ki exercise",
          },
          {
            targetSlug: "kamar-dard-kab-serious-hota-hai",
            anchorText: "kamar dard symptoms aur red flags",
          },
        ];
      case "best-exercises-for-neck-pain":
        return [
          {
            targetSlug: "best-exercises-for-lower-back-pain",
            anchorText: "kamar dard ki exercise",
          },
          {
            targetSlug: "kamar-dard-kab-serious-hota-hai",
            anchorText: "kamar dard symptoms",
          },
        ];
      case "best-exercises-for-lower-back-pain":
      case "safe-kamar-dard-exercises":
        return [
          { targetSlug: "kamar-dard-kab-serious-hota-hai", anchorText: "kamar dard symptoms" },
        ];
      default:
        return [];
    }
  })();

  return (
    <PageLayout>
      <section className="border-b border-border bg-background pt-28 pb-7 sm:pt-32 sm:pb-9">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-foreground">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <span className="mx-2">›</span>
            <Link to="/blog" className="hover:text-primary">
              Blog
            </Link>
            <span className="mx-2">›</span>
            <span className="text-foreground">{cat?.name ?? post.categoryName ?? "Article"}</span>
          </nav>
          <div className="max-w-4xl">
            <span className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-secondary">
              {cat?.name ?? post.categoryName ?? "Article"}
            </span>
            <h1 className="mt-4 max-w-[22ch] font-heading text-3xl font-extrabold leading-[1.12] tracking-tight text-primary sm:text-4xl lg:text-[3.25rem]">
              {post.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {post.metaDescription}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" /> {readingMinutes(post)} min read
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-secondary" />
                Updated{" "}
                {new Date(post.updated).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="clinical-article-shell mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-10">
          <article className="clinical-article-content min-w-0">
            <figure className="mb-7 overflow-hidden rounded-xl border border-border bg-surface">
              <img
                src={visual.src}
                alt={visual.alt}
                width={1440}
                height={810}
                loading="eager"
                decoding="async"
                className={`h-auto max-h-[480px] w-full ${visual.fit === "contain" ? "object-contain" : "object-cover"}`}
              />
            </figure>

            {/* Quick Answer (AEO) */}
            <div
              className="clinical-quick-answer mt-6 rounded-xl border border-secondary/40 border-l-4 border-l-secondary bg-accent/60 p-5 shadow-none sm:p-6"
              aria-label="Short answer"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-secondary">
                Quick Answer
              </p>
              <p className="mt-2 text-base leading-relaxed text-foreground">{post.quickAnswer}</p>
            </div>

            {post.slug === "best-exercises-for-lower-back-pain" && (
              <section
                className="mt-6 rounded-xl border border-border bg-surface p-5 sm:p-6"
                aria-labelledby="lower-back-exercise-summary"
              >
                <h2
                  id="lower-back-exercise-summary"
                  className="font-heading text-lg font-bold text-foreground"
                >
                  Kamar dard ki 6 exercises: starting repetitions
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Yeh general starting ranges hain, har patient ke liye fixed prescription nahi.
                  Exercise tabhi choose karein jab movement aap ke symptoms aur clinical situation
                  ke liye suitable ho.
                </p>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                    <thead className="bg-muted/60 text-foreground">
                      <tr>
                        <th scope="col" className="border border-border px-3 py-2.5 font-semibold">
                          Exercise
                        </th>
                        <th scope="col" className="border border-border px-3 py-2.5 font-semibold">
                          Starting dose
                        </th>
                        <th scope="col" className="border border-border px-3 py-2.5 font-semibold">
                          Technique focus
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-muted-foreground">
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Pelvic tilts
                        </th>
                        <td className="border border-border px-3 py-2.5">8–12 repetitions</td>
                        <td className="border border-border px-3 py-2.5">
                          Gentle lumbar movement; avoid forceful flattening.
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Cat-cow
                        </th>
                        <td className="border border-border px-3 py-2.5">6–10 repetitions</td>
                        <td className="border border-border px-3 py-2.5">
                          Move slowly through a comfortable range.
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Single knee-to-chest
                        </th>
                        <td className="border border-border px-3 py-2.5">
                          3–5 per side; hold 5–10 seconds
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          Skip if back or leg symptoms increase.
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Glute bridge
                        </th>
                        <td className="border border-border px-3 py-2.5">8–12 repetitions</td>
                        <td className="border border-border px-3 py-2.5">
                          Lift with hip extension; avoid lumbar over-arching.
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Bird-dog
                        </th>
                        <td className="border border-border px-3 py-2.5">
                          5–8 per side; hold 2–3 seconds
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          Keep pelvis level and trunk steady.
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Dead bug
                        </th>
                        <td className="border border-border px-3 py-2.5">5–8 per side</td>
                        <td className="border border-border px-3 py-2.5">
                          Shorten the range if trunk or pelvic control is lost.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {post.slug === "best-exercises-for-lower-back-pain" && (
              <section
                className="mt-6 rounded-xl border border-border bg-surface p-5 sm:p-6"
                aria-labelledby="lower-back-starter-plan"
              >
                <h2
                  id="lower-back-starter-plan"
                  className="font-heading text-lg font-bold text-foreground"
                >
                  A simple starting plan (example, not a prescription)
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  For uncomplicated back pain, when no warning signs are present and the movements
                  are comfortable, choose one mobility exercise and one strengthening exercise from
                  the guide. Start with one set at the listed repetitions rather than doing all six
                  movements.
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  <li>Try a comfortable 5–10 minute walk if walking does not worsen symptoms.</li>
                  <li>
                    Use gentle mobility more often if helpful; begin strengthening on 2–3
                    non-consecutive days per week.
                  </li>
                  <li>
                    Change only one dose variable at a time and review how you feel during the
                    activity and the following day.
                  </li>
                </ul>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  Do not use this example if you have emergency warning signs, new or progressive
                  weakness, a recent significant injury or surgery, or a clinician has advised
                  otherwise. Stop and seek assessment if leg symptoms spread or neurological
                  symptoms increase.
                </p>
              </section>
            )}

            {post.slug === "kamar-dard-kab-serious-hota-hai" && (
              <section
                className="mt-6 rounded-xl border border-border bg-surface p-5 sm:p-6"
                aria-labelledby="back-pain-symptom-patterns"
              >
                <h2
                  id="back-pain-symptom-patterns"
                  className="font-heading text-lg font-bold text-foreground"
                >
                  Kamar dard symptoms: what the pattern can tell you
                </h2>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                    <thead className="bg-muted/60 text-foreground">
                      <tr>
                        <th scope="col" className="border border-border px-3 py-2.5 font-semibold">
                          Pattern
                        </th>
                        <th scope="col" className="border border-border px-3 py-2.5 font-semibold">
                          Possible description
                        </th>
                        <th scope="col" className="border border-border px-3 py-2.5 font-semibold">
                          What it does not prove
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-muted-foreground">
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Local low-back pain
                        </th>
                        <td className="border border-border px-3 py-2.5">
                          Ache, stiffness or pain around the lower back, often affected by movement
                          or loading.
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          It does not identify one specific muscle, joint or disc as the cause.
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Referred buttock or leg pain
                        </th>
                        <td className="border border-border px-3 py-2.5">
                          Pain may be felt in the buttock or thigh as well as the back.
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          Pain location alone does not confirm nerve-root compression or sciatica.
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Possible nerve-related symptoms
                        </th>
                        <td className="border border-border px-3 py-2.5">
                          Pain travelling down the leg, tingling, numbness or weakness may need
                          neurological assessment.
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          A symptom list alone cannot confirm the exact nerve level or structural
                          cause.
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Emergency warning signs
                        </th>
                        <td className="border border-border px-3 py-2.5">
                          New bladder or bowel dysfunction, inability to pass urine, saddle-area
                          numbness or rapidly progressive weakness.
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          Do not self-triage these symptoms online; seek emergency medical
                          assessment.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  These patterns help describe symptoms; they are not a remote diagnostic test.
                  Clinical history and examination determine the next step.
                </p>
              </section>
            )}

            {post.slug === "kamar-dard-vs-sciatica-slipped-disc-nishaniyan" && (
              <section
                className="mt-6 rounded-xl border border-border bg-surface p-5 sm:p-6"
                aria-labelledby="back-pain-sciatica-disc-comparison"
              >
                <h2
                  id="back-pain-sciatica-disc-comparison"
                  className="font-heading text-lg font-bold text-foreground"
                >
                  Kamar dard vs sciatica vs slipped disc: comparison
                </h2>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[700px] border-collapse text-left text-sm">
                    <thead className="bg-muted/60 text-foreground">
                      <tr>
                        <th scope="col" className="border border-border px-3 py-2.5 font-semibold">
                          Term
                        </th>
                        <th scope="col" className="border border-border px-3 py-2.5 font-semibold">
                          What it describes
                        </th>
                        <th scope="col" className="border border-border px-3 py-2.5 font-semibold">
                          Common pattern
                        </th>
                        <th scope="col" className="border border-border px-3 py-2.5 font-semibold">
                          Important limitation
                        </th>
                      </tr>
                    </thead>
                    <tbody className="text-muted-foreground">
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Low back pain (kamar dard)
                        </th>
                        <td className="border border-border px-3 py-2.5">
                          A symptom of pain around the lumbar region.
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          May stay in the lower back or be felt in the buttock or thigh.
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          It does not name one specific tissue or diagnosis.
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Sciatica
                        </th>
                        <td className="border border-border px-3 py-2.5">
                          A nerve-related pain pattern involving the sciatic nerve or related nerve
                          roots.
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          Pain commonly travels from the buttock down one leg; tingling, numbness or
                          weakness may occur.
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          Not every leg pain is sciatica, and sciatica does not always mean a
                          slipped disc.
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          className="border border-border px-3 py-2.5 font-semibold text-foreground"
                        >
                          Slipped disc (disc herniation)
                        </th>
                        <td className="border border-border px-3 py-2.5">
                          A structural change in a spinal disc, sometimes called a bulge or
                          herniation.
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          May cause no symptoms; when clinically relevant it can contribute to back
                          or nerve-related leg symptoms.
                        </td>
                        <td className="border border-border px-3 py-2.5">
                          An MRI phrase alone does not prove the disc change is causing the person's
                          symptoms.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  The terms describe different things: a symptom, a symptom pattern and a possible
                  structural finding. Use clinical history and examination to interpret them.
                </p>
              </section>
            )}

            {post.slug === "best-physiotherapist-in-multan" && (
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Looking for local physiotherapy care? Explore PainFix as a{" "}
                <Link to="/" className="font-semibold text-primary underline underline-offset-4">
                  physiotherapist in Multan
                </Link>
                .
              </p>
            )}
            {searchIntentLinks.length > 0 && (
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Related guide:{" "}
                {searchIntentLinks.map((item, index) => (
                  <span key={item.targetSlug}>
                    {index > 0 ? " · " : ""}
                    <Link
                      to="/blog/$slug"
                      params={{ slug: item.targetSlug }}
                      className="font-semibold text-primary underline underline-offset-4"
                    >
                      {item.anchorText}
                    </Link>
                  </span>
                ))}
              </p>
            )}
            {(post.slug === "best-exercises-for-lower-back-pain" ||
              post.slug === "kamar-dard-kab-serious-hota-hai") && (
              <section
                className="mt-6 rounded-xl border border-border bg-surface p-5 sm:p-6"
                aria-labelledby="article-whatsapp-help"
              >
                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-1 h-5 w-5 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <h2
                      id="article-whatsapp-help"
                      className="font-heading text-lg font-bold text-foreground"
                    >
                      {post.slug === "best-exercises-for-lower-back-pain"
                        ? "Not sure which exercise is suitable for you?"
                        : "Symptoms keep returning or affecting daily activities?"}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {post.slug === "best-exercises-for-lower-back-pain"
                        ? "If you are unsure how to adapt an exercise, or your back or leg symptoms are not settling, share your concern with the PainFix team and ask whether an assessment is appropriate."
                        : "If there are no emergency warning signs but pain is persistent, recurring or limiting walking, sleep or work, contact PainFix to ask about a routine physiotherapy assessment."}
                    </p>
                    <a
                      href={articleWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta="article-whatsapp"
                      data-cta-location="quick-answer"
                      className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Ask PainFix on WhatsApp
                    </a>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {post.slug === "kamar-dard-kab-serious-hota-hai"
                        ? "Emergency warning signs need emergency medical assessment first, not a routine WhatsApp or clinic appointment."
                        : "This is general guidance, not a diagnosis. New or progressive weakness, saddle numbness, or bladder/bowel changes need urgent medical care."}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Scannable article navigation preserves the original section content and anchors. */}
            {post.sections.some((section) => section.heading) && (
              <nav className="clinical-section-nav mt-7" aria-label="In this article">
                <h2>What do you need to know?</h2>
                <div className="clinical-section-nav__grid">
                  {post.sections.map((section, index) =>
                    section.heading ? (
                      <a key={index} href={`#article-section-${index + 1}`}>
                        <span>{section.heading}</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-secondary"
                          aria-hidden="true"
                        />
                      </a>
                    ) : null,
                  )}
                </div>
              </nav>
            )}

            {/* Existing article sections and copy are retained. */}
            <div className="clinical-article-sections mt-8 space-y-8">
              {post.sections.map((s, i) => (
                <Reveal key={i} anim="up">
                  <section
                    id={s.heading ? `article-section-${i + 1}` : undefined}
                    className="clinical-article-section"
                  >
                    {s.heading && (
                      <h2 className="clinical-article-section__heading font-heading text-2xl font-extrabold text-foreground">
                        <ArticleSectionIcon heading={s.heading} />
                        <span>{s.heading}</span>
                      </h2>
                    )}
                    <div className={s.heading ? "mt-3 space-y-4" : "space-y-4"}>
                      {s.paragraphs.map((p, j) => (
                        <p key={j} className="text-base leading-relaxed text-muted-foreground">
                          {renderInlineLinks(p)}
                        </p>
                      ))}
                    </div>
                    {s.image && (
                      <figure className="my-6 overflow-hidden rounded-xl border border-border bg-surface">
                        <img
                          src={s.image.src}
                          alt={s.image.alt}
                          loading="lazy"
                          decoding="async"
                          className="h-auto w-full object-cover"
                        />
                        <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                          {s.image.alt}
                        </figcaption>
                      </figure>
                    )}
                    {s.list && (
                      <ul className="mt-4 space-y-2.5">
                        {s.list.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-muted-foreground">
                            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {post.slug === "best-exercises-for-lower-back-pain" &&
                      s.heading?.toLowerCase().includes("mobility") && (
                        <ExerciseVideoGroup type="mobility" />
                      )}
                    {post.slug === "best-exercises-for-lower-back-pain" &&
                      s.heading?.toLowerCase().includes("strengthen") && (
                        <ExerciseVideoGroup type="strengthening" />
                      )}
                    {post.slug !== "best-exercises-for-lower-back-pain" &&
                      i === exerciseSectionIndex &&
                      articleExerciseVideos.length > 0 && (
                        <ArticleExerciseVideos videos={articleExerciseVideos} />
                      )}
                  </section>
                </Reveal>
              ))}
            </div>
            {post.slug !== "best-exercises-for-lower-back-pain" &&
              exerciseSectionIndex < 0 &&
              articleExerciseVideos.length > 0 && (
                <ArticleExerciseVideos videos={articleExerciseVideos} />
              )}

            {post.slug === "best-exercises-for-lower-back-pain" && (
              <section className="mt-10" aria-labelledby="exercise-dose-reference">
                <h2
                  id="exercise-dose-reference"
                  className="font-heading text-2xl font-extrabold text-foreground"
                >
                  Quick reference: repetitions and starting dose
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Use this as a reference for the six movements described above, not as a fixed
                  prescription. Start with one set of one or two comfortable exercises; you do not
                  need to perform all six in one session.
                </p>
                <div className="mt-4 overflow-x-auto border border-border">
                  <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Suggested starting repetitions and movement focus for six lower-back exercises
                    </caption>
                    <thead className="bg-muted/50 text-foreground">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Exercise
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Starting dose
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Movement focus
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-muted-foreground">
                      <tr>
                        <th scope="row" className="px-4 py-3 font-medium text-foreground">
                          Pelvic tilts
                        </th>
                        <td className="px-4 py-3">8–12 repetitions</td>
                        <td className="px-4 py-3">Gentle lumbopelvic movement</td>
                      </tr>
                      <tr>
                        <th scope="row" className="px-4 py-3 font-medium text-foreground">
                          Cat–cow
                        </th>
                        <td className="px-4 py-3">6–10 slow repetitions</td>
                        <td className="px-4 py-3">Comfortable spinal movement</td>
                      </tr>
                      <tr>
                        <th scope="row" className="px-4 py-3 font-medium text-foreground">
                          Single knee-to-chest
                        </th>
                        <td className="px-4 py-3">3–5 per side, 5–10-second hold</td>
                        <td className="px-4 py-3">Comfortable hip and lumbar flexion</td>
                      </tr>
                      <tr>
                        <th scope="row" className="px-4 py-3 font-medium text-foreground">
                          Glute bridge
                        </th>
                        <td className="px-4 py-3">8–12 repetitions</td>
                        <td className="px-4 py-3">Hip extensor strengthening</td>
                      </tr>
                      <tr>
                        <th scope="row" className="px-4 py-3 font-medium text-foreground">
                          Bird-dog
                        </th>
                        <td className="px-4 py-3">5–8 per side, 2–3-second hold</td>
                        <td className="px-4 py-3">Trunk and pelvic control</td>
                      </tr>
                      <tr>
                        <th scope="row" className="px-4 py-3 font-medium text-foreground">
                          Dead bug
                        </th>
                        <td className="px-4 py-3">5–8 per side</td>
                        <td className="px-4 py-3">Trunk control during limb movement</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Reduce the range or repetitions if symptoms increase, or if the flare does not
                  settle back to your usual level within 24 hours. Stop and seek clinical assessment
                  for new numbness, weakness or pain spreading further down the leg.
                </p>
              </section>
            )}

            {/* Contextual link from the safety article to practical exercise instructions */}
            {post.slug === "safe-kamar-dard-exercises" && (
              <section className="mt-10 rounded-xl border border-border bg-surface p-6">
                <h2 className="font-heading text-xl font-bold text-foreground">
                  Looking for step-by-step exercise instructions?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  This guide focuses on warning signs and safe movement. For six practical
                  lower-back exercises with starting positions, repetitions and progression
                  guidance, read our
                  <Link
                    to="/blog/$slug"
                    params={{ slug: "best-exercises-for-lower-back-pain" }}
                    className="mx-1 font-semibold text-primary underline underline-offset-4"
                  >
                    six-exercise lower-back guide
                  </Link>
                  . Choose movements according to your symptoms and stop if warning signs develop.
                </p>
              </section>
            )}

            {post.slug === "best-exercises-for-lower-back-pain" && (
              <div className="mt-10">
                <LowerBackExerciseGallery />
              </div>
            )}
            {post.slug === "best-exercises-for-lower-back-pain" && (
              <p className="mt-6 text-sm text-muted-foreground">
                Explore more selected demonstrations in the{" "}
                <Link
                  to="/exercise-library"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  PainFix Exercise Video Library
                </Link>
                .
              </p>
            )}

            {post.slug === "kamar-dard-kab-serious-hota-hai" && (
              <section
                className="mt-10 rounded-xl border border-border bg-surface p-6"
                aria-labelledby="persistent-back-pain-assessment"
              >
                <h2
                  id="persistent-back-pain-assessment"
                  className="font-heading text-xl font-bold text-foreground"
                >
                  Persistent or recurring back pain?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  If your symptoms are not improving, keep returning, or are limiting walking, sleep
                  or work, arrange a routine physiotherapy assessment to review your movement,
                  strength and symptom pattern. This is not a substitute for urgent medical care
                  when warning signs are present.
                </p>
                <Link
                  to="/book-appointment"
                  className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  Request a physiotherapy assessment in Multan
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </section>
            )}

            {(() => {
              const resources: Record<
                string,
                { title: string; description: string; href: string }[]
              > = {
                "is-hijama-safe-benefits-and-precautions": [
                  {
                    title: "Hijama (Cupping Therapy) at PainFix",
                    description: "Review suitability screening, hygiene and aftercare.",
                    href: "/services/hijama-cupping-therapy",
                  },
                  {
                    title: "What Is Hijama? A Practical Guide",
                    description: "Understand cupping approaches and what a session involves.",
                    href: "/blog/what-is-hijama-cupping-therapy",
                  },
                  {
                    title: "Pain Management Physiotherapy",
                    description:
                      "Explore physiotherapy options for persistent muscle and joint pain.",
                    href: "/services/pain-management",
                  },
                ],
                "can-physiotherapy-avoid-surgery": [
                  {
                    title: "ACL Rehabilitation After Surgery",
                    description: "Understand criteria-based recovery after ACL reconstruction.",
                    href: "/blog/acl-rehabilitation",
                  },
                  {
                    title: "Knee Pain and Physiotherapy",
                    description: "Explore assessment and conservative management options.",
                    href: "/conditions/knee-pain",
                  },
                  {
                    title: "Exercise Therapy",
                    description: "See how progressive exercise is adapted during rehabilitation.",
                    href: "/services/exercise-therapy",
                  },
                ],
                "acl-rehabilitation": [
                  {
                    title: "Sports Injury Recovery",
                    description: "Review the stages of injury rehabilitation and return to sport.",
                    href: "/blog/sports-injury-recovery",
                  },
                  {
                    title: "Sports Rehabilitation at PainFix",
                    description:
                      "Explore supervised strength, agility and return-to-sport rehabilitation.",
                    href: "/services/sports-rehabilitation",
                  },
                  {
                    title: "Post-Surgical Rehabilitation",
                    description:
                      "Learn how rehabilitation follows the operation and surgeon's protocol.",
                    href: "/services/post-surgical-rehabilitation",
                  },
                ],
                "sports-injury-recovery": [
                  {
                    title: "ACL Rehabilitation After Surgery",
                    description: "Read a knee-ligament-specific rehabilitation guide.",
                    href: "/blog/acl-rehabilitation",
                  },
                  {
                    title: "Sports Rehabilitation at PainFix",
                    description:
                      "Explore sport-specific assessment, loading and return-to-play planning.",
                    href: "/services/sports-rehabilitation",
                  },
                  {
                    title: "Physiotherapy and Surgery",
                    description: "Understand when conservative rehabilitation may be appropriate.",
                    href: "/blog/can-physiotherapy-avoid-surgery",
                  },
                ],
              };
              const items = resources[post.slug] ?? [];
              if (!items.length) return null;
              return (
                <nav
                  className="mt-10 rounded-xl border border-border bg-surface p-6"
                  aria-label="Related clinical guides and services"
                >
                  <h2 className="font-heading text-xl font-bold text-foreground">
                    Related clinical guides and services
                  </h2>
                  <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                    {items.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="font-semibold text-primary underline underline-offset-4"
                        >
                          {item.title}
                        </a>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </li>
                    ))}
                  </ul>
                </nav>
              );
            })()}

            {/* Full key-point summary moved up for answer-first reading; every source takeaway is retained. */}
            {post.keyTakeaways.length > 0 && (
              <section
                className="clinical-takeaways clinical-takeaways--summary mt-7"
                aria-labelledby="article-key-points"
              >
                <h2 id="article-key-points">What you should know</h2>
                <ol>
                  {post.keyTakeaways.map((point, index) => (
                    <li key={point}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      {point}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* FAQs */}
            {post.faqs.length > 0 && (
              <div className="mt-12">
                <h2 className="font-heading text-2xl font-extrabold text-foreground">
                  Frequently Asked Questions
                </h2>
                <div className="mt-6">
                  <FaqAccordion faqs={post.faqs} />
                </div>
              </div>
            )}

            {clinicalSources.length > 0 && (
              <section
                className="mt-10 rounded-xl border border-border bg-surface p-6"
                aria-labelledby="clinical-evidence-sources"
              >
                <h2
                  id="clinical-evidence-sources"
                  className="font-heading text-xl font-bold text-foreground"
                >
                  Clinical evidence and further reading
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  These clinical guidelines and public-health resources support the general
                  information in this guide. They do not replace an individual assessment.
                </p>
                <ul className="mt-4 space-y-3">
                  {clinicalSources.map((source) => (
                    <li key={source.url} className="border-l-2 border-secondary pl-4">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-primary underline underline-offset-4"
                      >
                        {source.title}
                      </a>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {source.relevance}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Contextual next steps for the high-visibility lower-back exercise article */}
            {post.slug === "best-exercises-for-lower-back-pain" && (
              <section className="mt-10 rounded-xl border border-border bg-surface p-6">
                <h2 className="font-heading text-xl font-bold text-foreground">
                  When exercises are not enough
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Exercises can support recovery, but persistent or recurring kamar dard needs an
                  assessment to identify the cause and choose the right treatment. Read our
                  <Link
                    to="/blog/$slug"
                    params={{ slug: "back-pain-treatment-in-multan" }}
                    className="mx-1 font-semibold text-primary underline underline-offset-4"
                  >
                    back pain treatment guide for Multan
                  </Link>
                  or review the
                  <Link
                    to="/conditions/$slug"
                    params={{ slug: "back-pain" }}
                    className="mx-1 font-semibold text-primary underline underline-offset-4"
                  >
                    back pain condition and physiotherapy options
                  </Link>
                  before deciding on your next step. If symptoms persist, recur, or limit work or
                  daily activities, you can also{" "}
                  <Link
                    to="/book-appointment"
                    className="mx-1 font-semibold text-primary underline underline-offset-4"
                  >
                    book a physiotherapy assessment at PainFix in Multan
                  </Link>
                  . For exercise-specific stop signals and safe progression, read our
                  <Link
                    to="/blog/$slug"
                    params={{ slug: "safe-kamar-dard-exercises" }}
                    className="mx-1 font-semibold text-primary underline underline-offset-4"
                  >
                    safe lower-back exercise guide
                  </Link>
                  as well.
                </p>
                <div className="mt-5">
                  <Link
                    to="/book-appointment"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                  >
                    Request a clinic assessment in Multan
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </section>
            )}

            {/* Routine assessment pathway after red-flag triage; emergencies must not be routed to routine booking. */}
            {post.slug === "kamar-dard-kab-serious-hota-hai" && (
              <section
                className="mt-10 rounded-xl border border-border bg-surface p-6"
                aria-labelledby="back-pain-next-steps"
              >
                <h2
                  id="back-pain-next-steps"
                  className="font-heading text-xl font-bold text-foreground"
                >
                  Back pain: choosing the right next step
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  If you have new bladder or bowel dysfunction, saddle-area numbness, rapidly
                  progressive leg weakness, or another emergency warning sign, do not use routine
                  appointment booking; seek emergency medical assessment first. If none of these
                  warning signs are present but pain is persistent, recurring, or limiting daily
                  function, review the
                  <Link
                    to="/conditions/$slug"
                    params={{ slug: "back-pain" }}
                    className="mx-1 font-semibold text-primary underline underline-offset-4"
                  >
                    back-pain condition and physiotherapy guide
                  </Link>
                  and arrange an individual assessment if appropriate.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    to="/book-appointment"
                    className="inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
                  >
                    Book a physiotherapy assessment
                  </Link>
                  <Link
                    to="/conditions/$slug"
                    params={{ slug: "back-pain" }}
                    className="inline-flex min-h-11 items-center justify-center rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground"
                  >
                    Back pain treatment options
                  </Link>
                </div>
              </section>
            )}

            {/* Conversion CTA */}
            <div className="mt-12 overflow-hidden rounded-xl bg-primary p-7 text-center shadow-none sm:p-8">
              <h2 className="font-heading text-2xl font-extrabold text-primary-foreground">
                Have a question about this?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-primary-foreground/85">
                Chat with our physiotherapists on WhatsApp for honest advice about your condition —
                no obligation to book.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={articleWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="article-whatsapp"
                  data-cta-location="article-bottom"
                  className="ripple inline-flex items-center gap-2 rounded-2xl bg-background px-5 py-3 text-sm font-semibold text-primary shadow-card"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Consultation
                </a>
                <a
                  href={PHONE_TEL}
                  className="inline-flex items-center gap-2 rounded-2xl border border-primary-foreground/40 px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
                </a>
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-primary-foreground/40 px-5 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <MapPin className="h-4 w-4" /> Directions
                </a>
              </div>
            </div>

            {/* Medical disclaimer */}
            <p className="mt-8 rounded-lg border border-border bg-surface p-4 text-xs leading-relaxed text-muted-foreground">
              <strong className="text-foreground">Medical disclaimer:</strong> This article is for
              general education and is not a substitute for personalized medical advice, diagnosis
              or treatment. Always consult a qualified physiotherapist or healthcare professional
              about your specific condition.
            </p>
          </article>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            {related.length > 0 && (
              <section className="overflow-hidden rounded-xl border border-border bg-card">
                <h2 className="flex items-center gap-2 bg-primary px-5 py-4 font-heading text-base font-bold text-primary-foreground">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                  Related Articles
                </h2>
                <div className="divide-y divide-border px-4">
                  {related.map((item) => {
                    const itemVisual = getBlogVisual(item.category, item.heroImage, item.slug);
                    return (
                      <Link
                        key={item.slug}
                        to="/blog/$slug"
                        params={{ slug: item.slug }}
                        className="group flex items-center gap-3 py-3.5"
                      >
                        <img
                          src={itemVisual.src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-[4.5rem] w-[5.25rem] shrink-0 rounded-lg bg-surface object-cover"
                        />
                        <span className="min-w-0 flex-1 text-sm font-semibold leading-snug text-foreground group-hover:text-primary">
                          {item.title}
                        </span>
                        <ArrowRight
                          className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            <section className="overflow-hidden rounded-xl border border-secondary/30 bg-accent p-5">
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-heading text-lg font-bold leading-tight text-primary">
                    Need a physiotherapy assessment?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                    Speak with the PainFix team about your symptoms and suitable next steps in
                    Multan.
                  </p>
                </div>
              </div>
              <Link
                to="/book-appointment"
                data-cta="article-booking"
                data-cta-location="sidebar"
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-secondary px-4 py-3 text-sm font-bold text-secondary-foreground transition-colors hover:bg-secondary/90"
              >
                Book Appointment <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={articleWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg border border-primary/20 bg-background px-4 py-2.5 text-sm font-semibold text-primary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp PainFix
              </a>
            </section>

            <AuthorCard
              authorKey={post.authorKey}
              authorName={post.authorName}
              medicalReviewerKey={post.medicalReviewerKey}
              updated={post.updated}
            />

            {/* Share */}
            <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
              <p className="text-sm font-bold text-foreground">Share this article</p>
              <div className="mt-3 flex gap-2">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on Facebook"
                  className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={`${WHATSAPP_URL}?text=${encodeURIComponent(post.title + " " + shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on WhatsApp"
                  className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-secondary transition-colors hover:bg-secondary hover:text-secondary-foreground"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Related services */}
            {services.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
                <p className="text-sm font-bold text-foreground">Related Services</p>
                <ul className="mt-3 space-y-2">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to="/services/$slug"
                        params={{ slug: s.slug }}
                        className="group inline-flex items-center gap-1.5 text-sm text-primary"
                      >
                        {s.title}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Related conditions */}
            {conditions.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-6 shadow-soft">
                <p className="text-sm font-bold text-foreground">Related Conditions</p>
                <ul className="mt-3 space-y-2">
                  {conditions.map((c) => (
                    <li key={c.slug}>
                      <Link
                        to="/conditions/$slug"
                        params={{ slug: c.slug }}
                        className="group inline-flex items-center gap-1.5 text-sm text-primary"
                      >
                        {c.title}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>

        {/* Related articles remain in the approved desktop sidebar; avoid repeating the same list below the article. */}
      </div>
    </PageLayout>
  );
}
