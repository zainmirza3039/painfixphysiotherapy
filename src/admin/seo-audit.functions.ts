/* eslint-disable prettier/prettier */
import { createServerFn } from "@tanstack/react-start";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const SITE_ORIGIN = "https://painfixphysiotherapy.com";
const SITE_HOST = new URL(SITE_ORIGIN).hostname;
const MAX_PAGES = 25;
const MAX_LINK_CHECKS = 20;
const MAX_HTML_BYTES = 1_000_000;
const REQUEST_TIMEOUT_MS = 5_000;

export interface SeoAuditFinding {
  id: string;
  severity: "critical" | "high" | "medium" | "low";
  category: "technical" | "on-page" | "indexing" | "content" | "links" | "local-seo";
  issue: string;
  url: string;
  evidence: string;
  recommendation: string;
}

export interface SeoAuditReport {
  scannedAt: string;
  pagesScanned: number;
  linksChecked: number;
  findings: SeoAuditFinding[];
  warnings: string[];
  source: "live-crawl";
}

type FetchResult = {
  response: Response;
  finalUrl: string;
  redirects: string[];
};

function isAllowedSiteUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      (url.protocol === "https:" || url.protocol === "http:") &&
      url.hostname.toLowerCase() === SITE_HOST &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

async function fetchSiteUrl(value: string, method: "GET" | "HEAD" = "GET"): Promise<FetchResult> {
  if (!isAllowedSiteUrl(value)) throw new Error("The SEO crawler only accepts PainFix website URLs.");

  let current = new URL(value).toString();
  const redirects: string[] = [];

  for (let hop = 0; hop <= 4; hop += 1) {
    if (!isAllowedSiteUrl(current)) throw new Error("A redirect attempted to leave the PainFix domain.");
    const response = await fetch(current, {
      method,
      redirect: "manual",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      headers: { "User-Agent": "PainFix-Live-SEO-Audit/1.0 (+https://painfixphysiotherapy.com)" },
    });

    if (![301, 302, 303, 307, 308].includes(response.status)) {
      return { response, finalUrl: current, redirects };
    }

    const location = response.headers.get("location");
    if (!location) return { response, finalUrl: current, redirects };
    const next = new URL(location, current).toString();
    if (!isAllowedSiteUrl(next)) throw new Error("A redirect attempted to leave the PainFix domain.");
    redirects.push(current + " → " + next);
    current = next;
  }

  throw new Error("The website exceeded the redirect limit.");
}

function decodeXml(value: string): string {
  return value.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
}

function getAttribute(tag: string, name: string): string | null {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = tag.match(new RegExp("\\b" + escaped + "\\s*=\\s*([\"'])(.*?)\\1", "i"));
  return match?.[2]?.trim() ?? null;
}

function plainText(value: string): string {
  return value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
}

function extractMeta(html: string, name: string): string | null {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const tag = tags.find((item) => {
    const key = getAttribute(item, "name") ?? getAttribute(item, "property");
    return key?.toLowerCase() === name.toLowerCase();
  });
  return tag ? getAttribute(tag, "content") : null;
}

function addFinding(
  findings: SeoAuditFinding[],
  input: Omit<SeoAuditFinding, "id">,
): void {
  findings.push({ ...input, id: input.category + ":" + input.url + ":" + input.issue });
}

async function readSitemap(warnings: string[]): Promise<string[]> {
  const candidates = [SITE_ORIGIN + "/sitemap.xml", SITE_ORIGIN + "/sitemap_index.xml"];
  for (const sitemapUrl of candidates) {
    try {
      const { response } = await fetchSiteUrl(sitemapUrl);
      if (!response.ok) continue;
      const xml = await response.text();
      const locations = [...xml.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)]
        .map((match) => decodeXml(match[1]))
        .filter(isAllowedSiteUrl);
      if (!locations.length) continue;

      const sitemapFiles = locations.filter((url) => /sitemap[^/]*\.xml(?:$|\?)/i.test(url));
      if (sitemapFiles.length) {
        const nested: string[] = [];
        for (const nestedUrl of sitemapFiles.slice(0, 10)) {
          try {
            const nestedResult = await fetchSiteUrl(nestedUrl);
            if (!nestedResult.response.ok) continue;
            const nestedXml = await nestedResult.response.text();
            nested.push(...[...nestedXml.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)]
              .map((match) => decodeXml(match[1])).filter(isAllowedSiteUrl));
          } catch {
            warnings.push("A nested sitemap could not be fetched: " + nestedUrl);
          }
        }
        if (nested.length) return [...new Set(nested)].slice(0, MAX_PAGES);
      }
      return [...new Set(locations)].slice(0, MAX_PAGES);
    } catch {
      // Try the next conventional sitemap location.
    }
  }
  warnings.push("No readable XML sitemap was found at /sitemap.xml or /sitemap_index.xml.");
  return [SITE_ORIGIN + "/"];
}

async function auditPage(url: string, findings: SeoAuditFinding[]) {
  const started = Date.now();
  const { response, finalUrl, redirects } = await fetchSiteUrl(url);
  const durationMs = Date.now() - started;

  if (response.status >= 400) {
    addFinding(findings, {
      severity: response.status >= 500 ? "critical" : "high",
      category: "technical",
      issue: "Sitemap URL returns HTTP " + response.status,
      url,
      evidence: "The live server returned HTTP " + response.status + ".",
      recommendation: "Restore the page or remove/update the URL in the XML sitemap and internal links.",
    });
    return { url, html: "", links: [] as string[], status: response.status, durationMs };
  }

  if (redirects.length) {
    addFinding(findings, {
      severity: "medium",
      category: "technical",
      issue: "Sitemap URL redirects",
      url,
      evidence: redirects.join("; "),
      recommendation: "Update sitemap entries and internal links to point directly to the final canonical URL.",
    });
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) {
    addFinding(findings, {
      severity: "medium",
      category: "technical",
      issue: "Sitemap URL is not HTML",
      url,
      evidence: "The response content type is " + (contentType || "missing") + ".",
      recommendation: "Remove non-page resources from the page sitemap.",
    });
    return { url, html: "", links: [] as string[], status: response.status, durationMs };
  }

  const declaredLength = Number(response.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_HTML_BYTES) {
    addFinding(findings, {
      severity: "low",
      category: "technical",
      issue: "Page exceeds crawler content limit",
      url,
      evidence: "Content-Length is " + declaredLength + " bytes; parsing was skipped.",
      recommendation: "Review unusually large HTML responses and defer non-critical markup.",
    });
    return { url, html: "", links: [] as string[], status: response.status, durationMs };
  }

  const html = (await response.text()).slice(0, MAX_HTML_BYTES);
  const title = plainText(html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const description = extractMeta(html, "description");
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => plainText(m[1]));
  const canonicalTag = (html.match(/<link\b[^>]*rel\s*=\s*["'][^"']*canonical[^"']*["'][^>]*>/i) ?? [])[0];
  const canonical = canonicalTag ? getAttribute(canonicalTag, "href") : null;
  const robots = response.headers.get("x-robots-tag") ?? extractMeta(html, "robots") ?? extractMeta(html, "googlebot");
  const images = html.match(/<img\b[^>]*>/gi) ?? [];
  const missingAlt = images.filter((img) => getAttribute(img, "alt") === null).length;

  if (!title) addFinding(findings, {
    severity: "high", category: "on-page", issue: "Missing page title", url,
    evidence: "No non-empty <title> element was found.",
    recommendation: "Add a unique, descriptive title aligned with the page's primary search intent.",
  });
  else if (title.length > 60) addFinding(findings, {
    severity: "low", category: "on-page", issue: "Title is longer than 60 characters", url,
    evidence: "Title length is " + title.length + " characters: " + title,
    recommendation: "Review whether the title can be shortened without losing the primary topic or Multan relevance.",
  });

  if (!description) addFinding(findings, {
    severity: "medium", category: "on-page", issue: "Missing meta description", url,
    evidence: "No meta name=\"description\" was found.",
    recommendation: "Write a unique, accurate description that summarizes the page and supports its search intent.",
  });
  else if (description.length > 160) addFinding(findings, {
    severity: "low", category: "on-page", issue: "Meta description is longer than 160 characters", url,
    evidence: "Description length is " + description.length + " characters.",
    recommendation: "Tighten the description while preserving its main benefit and local relevance.",
  });

  if (h1s.length === 0) addFinding(findings, {
    severity: "medium", category: "on-page", issue: "Missing H1 heading", url,
    evidence: "No H1 element was found in the returned HTML.",
    recommendation: "Add one visible, descriptive H1 that reflects the page's main topic.",
  });
  else if (h1s.length > 1) addFinding(findings, {
    severity: "low", category: "on-page", issue: "Multiple H1 headings", url,
    evidence: "Found " + h1s.length + " H1 elements: " + h1s.slice(0, 4).join(" | "),
    recommendation: "Review the heading outline and keep one primary page heading where practical.",
  });

  if (!canonical) addFinding(findings, {
    severity: "medium", category: "indexing", issue: "Missing canonical URL", url,
    evidence: "No rel=canonical link element was found.",
    recommendation: "Add a self-referencing canonical URL or the intended canonical destination.",
  });
  else {
    const canonicalUrl = new URL(canonical, finalUrl).toString();
    if (!isAllowedSiteUrl(canonicalUrl)) addFinding(findings, {
      severity: "high", category: "indexing", issue: "Canonical points outside PainFix domain", url,
      evidence: "Canonical URL resolves to " + canonicalUrl,
      recommendation: "Correct the canonical to the intended PainFix URL unless cross-domain canonicalization is deliberate.",
    });
    else if (new URL(canonicalUrl).pathname.replace(/\/$/, "") !== new URL(finalUrl).pathname.replace(/\/$/, "")) addFinding(findings, {
      severity: "medium", category: "indexing", issue: "Canonical points to a different path", url,
      evidence: "Canonical URL is " + canonicalUrl,
      recommendation: "Confirm that the destination is the preferred duplicate-free URL and returns HTTP 200.",
    });
  }

  if (robots && /(?:noindex|none)/i.test(robots)) addFinding(findings, {
    severity: "high", category: "indexing", issue: "Page has a noindex directive", url,
    evidence: "Robots meta content: " + robots,
    recommendation: "If this page should appear in search, remove the noindex directive after confirming its purpose.",
  });

  if (missingAlt > 0) addFinding(findings, {
    severity: "low", category: "content", issue: "Images missing alt attributes", url,
    evidence: missingAlt + " of " + images.length + " image elements have no alt attribute.",
    recommendation: "Add concise, contextual alt text to meaningful images; use empty alt text only for decorative images.",
  });

  if (durationMs > 2500) addFinding(findings, {
    severity: "low", category: "technical", issue: "Slow HTML response during audit", url,
    evidence: "The HTML response took " + durationMs + " ms from the audit server.",
    recommendation: "Check hosting response time and repeat with field or lab performance tools. This is not a Core Web Vitals measurement.",
  });

  const links = [...html.matchAll(/<a\b[^>]*href\s*=\s*(["'])(.*?)\1/gi)]
    .map((match) => {
      try { return new URL(match[2], finalUrl).toString(); } catch { return ""; }
    })
    .filter((href) => href && isAllowedSiteUrl(href) && !href.includes("#"));
  return { url, html, links: [...new Set(links)], status: response.status, durationMs };
}

function auditLocalBusinessSchema(html: string, findings: SeoAuditFinding[]): void {
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter((match) => (getAttribute("<script " + match[1] + ">", "type") ?? "").toLowerCase() === "application/ld+json");
  const entities: Record<string, unknown>[] = [];

  const visit = (value: unknown): void => {
    if (Array.isArray(value)) {
      value.forEach(visit);
      return;
    }
    if (!value || typeof value !== "object") return;
    const object = value as Record<string, unknown>;
    const rawType = object["@type"];
    const types = (Array.isArray(rawType) ? rawType : [rawType])
      .filter((item): item is string => typeof item === "string");
    if (types.some((type) => /^(LocalBusiness|MedicalClinic|MedicalBusiness|MedicalOrganization|HealthAndBeautyBusiness)$/i.test(type.split("/").pop() ?? type))) {
      entities.push(object);
    }
    if (object["@graph"]) visit(object["@graph"]);
    if (object.mainEntity) visit(object.mainEntity);
    if (object.publisher) visit(object.publisher);
  };

  for (const script of scripts) {
    try { visit(JSON.parse(script[2])); } catch { /* Invalid JSON-LD is ignored here, not executed. */ }
  }

  const homepage = SITE_ORIGIN + "/";

  const visibleHtml = html.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ");
  if (!/\bmultan\b/i.test(plainText(visibleHtml))) addFinding(findings, {
    severity: "low",
    category: "local-seo",
    issue: "Homepage lacks a visible Multan location signal",
    url: homepage,
    evidence: "The visible homepage text returned by the crawler does not contain the word Multan.",
    recommendation: "If the clinic serves Multan, state the service location naturally in visible homepage copy and contact details.",
  });

  if (entities.length === 0) {
    addFinding(findings, {
      severity: "medium",
      category: "local-seo",
      issue: "No LocalBusiness or medical-clinic structured data found",
      url: homepage,
      evidence: "No valid JSON-LD entity with LocalBusiness, MedicalClinic, MedicalOrganization or HealthAndBeautyBusiness type was detected.",
      recommendation: "Add accurate MedicalClinic or an appropriate LocalBusiness JSON-LD entity with the clinic's verified name, address, telephone and URL.",
    });
    return;
  }

  const missing: string[] = [];
  const allTypes = entities.flatMap((entity) => {
    const raw = entity["@type"];
    return (Array.isArray(raw) ? raw : [raw]).filter((item): item is string => typeof item === "string");
  });
  if (!entities.some((entity) => typeof entity.name === "string" && entity.name.trim())) missing.push("name");
  if (!entities.some((entity) => entity.address && typeof entity.address === "object")) missing.push("PostalAddress");
  if (!entities.some((entity) => typeof entity.telephone === "string" && entity.telephone.trim())) missing.push("telephone");
  if (missing.length) addFinding(findings, {
    severity: "high",
    category: "local-seo",
    issue: "Local business schema is missing key NAP properties",
    url: homepage,
    evidence: "Detected schema types: " + [...new Set(allTypes)].join(", ") + ". Missing: " + missing.join(", ") + ".",
    recommendation: "Populate the clinic's verified business name, PostalAddress and public telephone in the structured data. Keep these consistent with the visible contact details and Google Business Profile.",
  });

  const addressObjects = entities.map((entity) => entity.address).filter((address): address is Record<string, unknown> => !!address && typeof address === "object");
  const hasMultan = addressObjects.some((address) => String(address.addressLocality ?? "").toLowerCase().includes("multan"));
  if (addressObjects.length && !hasMultan) addFinding(findings, {
    severity: "medium",
    category: "local-seo",
    issue: "Structured address does not identify Multan",
    url: homepage,
    evidence: "A structured PostalAddress exists, but no addressLocality containing Multan was detected.",
    recommendation: "Set addressLocality to Multan and verify the full postal address against the clinic's real-world NAP details.",
  });


}

async function assertSeoAuditAdmin(context: {
  supabase: SupabaseClient<Database>;
  userId: string;
}) {
  const [admin, superAdmin] = await Promise.all([
    context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" }),
    context.supabase.rpc("has_role", { _user_id: context.userId, _role: "super_admin" }),
  ]);
  if (admin.error || superAdmin.error || (!admin.data && !superAdmin.data)) {
    throw new Error("Forbidden: administrator access required.");
  }
}

export const runLiveSeoAudit = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<SeoAuditReport> => {
    await assertSeoAuditAdmin(context);
    const warnings: string[] = [];
    const findings: SeoAuditFinding[] = [];

    const robotsResult = await fetchSiteUrl(SITE_ORIGIN + "/robots.txt").catch(() => null);
    if (!robotsResult || !robotsResult.response.ok) {
      addFinding(findings, {
        severity: "medium", category: "technical", issue: "robots.txt unavailable", url: SITE_ORIGIN + "/robots.txt",
        evidence: robotsResult ? "HTTP " + robotsResult.response.status : "The request failed.",
        recommendation: "Publish a readable robots.txt with deliberate crawler rules and the sitemap location.",
      });
    } else {
      const robots = await robotsResult.response.text();
      if (!/sitemap:\s*https?:\/\//i.test(robots)) warnings.push("robots.txt does not declare a Sitemap URL.");
      const wildcardGroups = robots.split(/(?=^user-agent\s*:)/im).filter((group) => /^user-agent\s*:\s*\*/im.test(group));
      if (wildcardGroups.some((group) => /^disallow\s*:\s*\/\s*$/im.test(group))) addFinding(findings, {
        severity: "critical", category: "indexing", issue: "robots.txt blocks all crawlers site-wide",
        url: SITE_ORIGIN + "/robots.txt", evidence: "A wildcard user-agent group contains Disallow: /.",
        recommendation: "Remove the site-wide block if public PainFix pages are intended to be crawlable.",
      });
    }

    const urls = await readSitemap(warnings);
    const pages = [];
    for (let i = 0; i < urls.length; i += 5) {
      const batch = urls.slice(i, i + 5);
      const results = await Promise.all(batch.map(async (url) => {
        try {
          return await auditPage(url, findings);
        } catch (error) {
          addFinding(findings, {
            severity: "high", category: "technical", issue: "Page could not be fetched", url,
            evidence: error instanceof Error ? error.message : "Unknown fetch error.",
            recommendation: "Check the page's live availability, redirect chain and hosting response.",
          });
          return { url, html: "", links: [] as string[], status: 0, durationMs: 0 };
        }
      }));
      pages.push(...results);
    }

    const homepagePage = pages.find((page) => new URL(page.url).pathname === "/" || new URL(page.url).pathname === "");
    if (homepagePage?.html) auditLocalBusinessSchema(homepagePage.html, findings);

    const titleOwners = new Map<string, string[]>();
    const descriptionOwners = new Map<string, string[]>();
    for (const page of pages) {
      if (!page.html) continue;
      const title = plainText(page.html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "");
      const description = extractMeta(page.html, "description") ?? "";
      if (title) titleOwners.set(title.toLowerCase(), [...(titleOwners.get(title.toLowerCase()) ?? []), page.url]);
      if (description) descriptionOwners.set(description.toLowerCase(), [...(descriptionOwners.get(description.toLowerCase()) ?? []), page.url]);
    }
    for (const [title, owners] of titleOwners) if (owners.length > 1) addFinding(findings, {
      severity: "medium", category: "on-page", issue: "Duplicate page titles", url: owners[0],
      evidence: '"' + title + '" appears on ' + owners.length + ' crawled URLs: ' + owners.slice(0, 5).join(", "),
      recommendation: "Give each indexable page a distinct title aligned with its own search intent.",
    });
    for (const [description, owners] of descriptionOwners) if (owners.length > 1) addFinding(findings, {
      severity: "low", category: "on-page", issue: "Duplicate meta descriptions", url: owners[0],
      evidence: "The same description appears on " + owners.length + " crawled URLs: " + owners.slice(0, 5).join(", "),
      recommendation: "Write page-specific descriptions instead of reusing the same snippet.",
    });

    const linkTargets = [...new Set(pages.flatMap((page) => page.links))]
      .filter((url) => url !== SITE_ORIGIN + "/" && !urls.includes(url))
      .slice(0, MAX_LINK_CHECKS);
    let linksChecked = 0;
    for (let i = 0; i < linkTargets.length; i += 5) {
      const batch = linkTargets.slice(i, i + 5);
      const checked = await Promise.all(batch.map(async (url) => {
        try {
          let result = await fetchSiteUrl(url, "HEAD");
          if (result.response.status === 403 || result.response.status === 405 || result.response.status === 501) result = await fetchSiteUrl(url, "GET");
          return { url, status: result.response.status, finalUrl: result.finalUrl, redirects: result.redirects };
        } catch {
          return { url, status: 0, finalUrl: url, redirects: [] as string[] };
        }
      }));
      linksChecked += checked.length;
      for (const link of checked) {
        if (link.status === 404 || link.status === 410 || link.status === 0 || link.status >= 500) addFinding(findings, {
          severity: link.status >= 500 || link.status === 0 ? "high" : "medium",
          category: "links", issue: "Broken internal link (HTTP " + (link.status || "request failed") + ")",
          url: link.url, evidence: "A crawled internal link did not return a usable response.",
          recommendation: "Repair the destination, replace the link, or remove it if the page is intentionally retired.",
        });
        else if (link.redirects.length) addFinding(findings, {
          severity: "low", category: "links", issue: "Internal link uses a redirect", url: link.url,
          evidence: link.redirects.join("; "),
          recommendation: "Update the source link to the final destination to reduce redirect hops.",
        });
      }
    }

    return {
      scannedAt: new Date().toISOString(),
      pagesScanned: pages.length,
      linksChecked,
      findings: findings.sort((a, b) => {
        const order = { critical: 0, high: 1, medium: 2, low: 3 };
        return order[a.severity] - order[b.severity];
      }),
      warnings,
      source: "live-crawl",
    };
  });
