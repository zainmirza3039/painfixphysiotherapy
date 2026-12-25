import { SITE_URL } from "@/components/site/constants";

export interface MetaInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
}

const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/painfix-logo.png`;
const DEFAULT_SOCIAL_IMAGE_ALT = "PainFix Physiotherapy Clinic in Multan";

/** Resolve imported asset paths and CMS image URLs to absolute social-card URLs. */
function absoluteSocialImageUrl(image?: string): string {
  if (!image) return DEFAULT_SOCIAL_IMAGE;
  if (/^https?:\/\//i.test(image)) return image;
  return `${SITE_URL}${image.startsWith("/") ? "" : "/"}${image}`;
}

/** Build a consistent, complete social metadata array for a route head(). */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  image,
  imageAlt,
}: MetaInput) {
  const url = `${SITE_URL}${path}`;
  const socialImage = absoluteSocialImageUrl(image);
  const socialImageAlt = imageAlt || DEFAULT_SOCIAL_IMAGE_ALT;
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:image", content: socialImage },
    { property: "og:image:secure_url", content: socialImage },
    { property: "og:image:alt", content: socialImageAlt },
    { property: "og:site_name", content: "PainFix Physiotherapy Clinic" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: socialImage },
    { name: "twitter:image:alt", content: socialImageAlt },
  ];
}

/** Canonical link for a leaf route. */
export function canonical(path: string) {
  return [{ rel: "canonical", href: `${SITE_URL}${path}` }];
}

export interface Crumb {
  label: string;
  path: string;
}

/** BreadcrumbList JSON-LD script for head(). */
export function breadcrumbLd(items: Crumb[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        item: `${SITE_URL}${c.path}`,
      })),
    }),
  };
}

/** FAQPage JSON-LD script for head(). */
export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    }),
  };
}
