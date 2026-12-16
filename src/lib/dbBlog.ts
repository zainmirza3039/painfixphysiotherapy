import type { BlogPost, BlogSection } from "@/data/blog";
import { blogCategoryMap } from "@/data/blog";
import type { PublicDbPost } from "./blog.functions";
import { slugify } from "@/admin/utils";

/** Convert CMS Markdown into the structured sections consumed by the article renderer. */
function toSections(content: string | null, title: string): BlogSection[] {
  if (!content?.trim()) return [{ paragraphs: [] }];
  const lines = content.replace(/\r\n?/g, "\n").split("\n");
  const sections: BlogSection[] = [];
  let current: BlogSection = { paragraphs: [] };
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      current.paragraphs.push(paragraph.join(" ").trim());
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list.length) {
      current.list = [...(current.list ?? []), ...list];
      list = [];
    }
  };
  const flushSection = () => {
    flushParagraph();
    flushList();
    if (current.heading || current.paragraphs.length || current.list?.length || current.image) {
      sections.push(current);
    }
    current = { paragraphs: [] };
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }
    if (/^#{1,2}\s+/.test(line)) {
      flushSection();
      const heading = line.replace(/^#{1,2}\s+/, "").trim();
      if (heading.toLowerCase() !== title.toLowerCase()) current.heading = heading;
      continue;
    }
    const imageMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
      flushParagraph();
      flushList();
      current.image = { alt: imageMatch[1] || "Stroke rehabilitation", src: imageMatch[2] };
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      flushParagraph();
      list.push(line.replace(/^[-*]\s+/, "").trim());
      continue;
    }
    flushList();
    paragraph.push(line.replace(/^>\s?/, ""));
  }
  flushSection();
  return sections.length ? sections : [{ paragraphs: [content.trim()] }];
}

/** Resolve a CMS category string to a known category slug (or a slugified fallback). */
export function dbCategorySlug(category: string | null): string {
  if (!category) return "patient-education";
  const raw = category.trim();
  const slug = slugify(raw);
  if (blogCategoryMap[slug]) return slug;
  // Match by display name too (e.g. "Back Pain" → "back-pain").
  const byName = Object.values(blogCategoryMap).find(
    (c) => c.name.toLowerCase() === raw.toLowerCase(),
  );
  return byName?.slug ?? slug;
}

/**
 * Convert a published CMS post into the BlogPost shape used across the public UI
 * (cards, category pages, article page). CMS posts carry `source: "cms"` so
 * components can prefer the uploaded featured image and skip static-only chrome.
 */
export function dbPostToBlogPost(row: PublicDbPost): BlogPost {
  const categorySlug = dbCategorySlug(row.category);
  const date = row.publish_at ?? row.created_at;
  return {
    slug: row.slug,
    title: row.title,
    seoTitle: row.seo_title?.trim() || row.title,
    metaDescription: row.meta_description?.trim() || row.excerpt?.trim() || row.title,
    category: categorySlug,
    categoryName: blogCategoryMap[categorySlug]?.name ?? row.category ?? "Article",
    tags: row.tags ?? [],
    excerpt: row.excerpt?.trim() || row.meta_description?.trim() || "",
    quickAnswer: row.excerpt?.trim() || row.meta_description?.trim() || "",
    date,
    updated: row.updated_at ?? date,
    authorKey: "",
    medicalReviewerKey: row.medical_reviewer_key ?? undefined,
    authorName: row.author?.trim() || undefined,
    heroImage: row.featured_image?.trim() || undefined,
    sections: toSections(row.content, row.title),
    faqs: [],
    keyTakeaways: [],
    relatedServices: [],
    relatedConditions: [],
    source: "cms",
  };
}

/**
 * Merge static posts with CMS posts, newest first.
 * If a slug exists in both, the CMS version wins (it is the editable source of truth).
 */
export function mergeBlogPosts(staticPosts: BlogPost[], dbPosts: BlogPost[]): BlogPost[] {
  const bySlug = new Map<string, BlogPost>();
  for (const p of staticPosts) bySlug.set(p.slug, p);
  for (const p of dbPosts) bySlug.set(p.slug, p);
  return [...bySlug.values()].sort((a, b) => +new Date(b.date) - +new Date(a.date));
}
