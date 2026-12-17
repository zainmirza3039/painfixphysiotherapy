/* eslint-disable prettier/prettier */
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  Users,
  CalendarClock,
  Home,
  Newspaper,
  TrendingUp,
  RefreshCw,
  ExternalLink,
  Globe2,
  AlertTriangle,
  Clock3,
} from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { runLiveSeoAudit, type SeoAuditFinding, type SeoAuditReport } from "@/admin/seo-audit.functions";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminOnly } from "@/components/admin/AdminOnly";
import { StatCard } from "@/components/admin/StatCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_authenticated/admin/reports")({
  component: () => (
    <AdminOnly>
      <ReportsPage />
    </AdminOnly>
  ),
});

function countBy<T>(rows: T[], key: (r: T) => string): Record<string, number> {
  return rows.reduce<Record<string, number>>((acc, r) => {
    const k = key(r) || "unknown";
    acc[k] = (acc[k] ?? 0) + 1;
    return acc;
  }, {});
}

function severityVariant(severity: SeoAuditFinding["severity"]) {
  if (severity === "critical" || severity === "high") return "destructive" as const;
  if (severity === "medium") return "secondary" as const;
  return "outline" as const;
}

function ReportsPage() {
  const [savedAudit, setSavedAudit] = useState<SeoAuditReport | null>(null);
  useEffect(() => {
    const stored = localStorage.getItem("painfix-live-seo-audit");
    if (!stored) return;
    try {
      setSavedAudit(JSON.parse(stored) as SeoAuditReport);
    } catch {
      localStorage.removeItem("painfix-live-seo-audit");
    }
  }, []);

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "reports"],
    queryFn: async () => {
      const [patients, appts, visits, posts] = await Promise.all([
        supabase.from("patients").select("status"),
        supabase.from("appointments").select("status, created_at"),
        supabase.from("home_visit_requests").select("status"),
        supabase.from("blog_posts").select("status, views"),
      ]);
      for (const result of [patients, appts, visits, posts]) {
        if (result.error) throw result.error;
      }
      return {
        patients: patients.data ?? [],
        appts: appts.data ?? [],
        visits: visits.data ?? [],
        posts: posts.data ?? [],
      };
    },
  });

  const seoAudit = useMutation({
    mutationFn: () => runLiveSeoAudit(),
    onSuccess: (report) => {
      setSavedAudit(report);
      localStorage.setItem("painfix-live-seo-audit", JSON.stringify(report));
      toast.success("Live website SEO audit completed.");
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : "Live SEO audit could not be completed.");
    },
  });

  if (isLoading || !data) {
    return (
      <div>
        <AdminPageHeader title="Analysis Report" description="Clinic performance and website health." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      </div>
    );
  }

  const patientStatus = countBy(data.patients, (p) => p.status ?? "active");
  const apptStatus = countBy(data.appts, (a) => a.status ?? "pending");
  const visitStatus = countBy(data.visits, (v) => v.status ?? "new");
  const totalViews = data.posts.reduce((s, p) => s + (p.views ?? 0), 0);
  const publishedPosts = data.posts.filter((p) => p.status === "published").length;
  const audit = seoAudit.data ?? savedAudit;
  const findings = audit?.findings ?? [];
  const severityCounts = findings.reduce<Record<string, number>>((acc, finding) => {
    acc[finding.severity] = (acc[finding.severity] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-8">
      <AdminPageHeader
        title="Analysis Report"
        description="Clinic performance, operational activity and live website health."
      />

      <section aria-label="Clinic performance">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">CLINIC PERFORMANCE</p>
          <h2 className="mt-1 text-lg font-semibold text-foreground">Operational overview</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Patients"
            value={data.patients.length}
            icon={<Users className="h-5 w-5" />}
            accent="primary"
          />
          <StatCard
            label="Total Appointments"
            value={data.appts.length}
            icon={<CalendarClock className="h-5 w-5" />}
            accent="secondary"
          />
          <StatCard
            label="Home Visit Requests"
            value={data.visits.length}
            icon={<Home className="h-5 w-5" />}
            accent="amber"
          />
          <StatCard
            label="Blog Views"
            value={totalViews}
            icon={<Newspaper className="h-5 w-5" />}
            accent="rose"
            hint={publishedPosts + " published"}
          />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <BreakdownCard title="Patients by status" data={patientStatus} color="bg-primary" />
          <BreakdownCard title="Appointments by status" data={apptStatus} color="bg-secondary" />
          <BreakdownCard title="Home visits by status" data={visitStatus} color="bg-amber-500" />
        </div>
      </section>

      <section className="space-y-5" aria-labelledby="live-seo-audit-title">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">WEBSITE HEALTH</p>
            <h2 id="live-seo-audit-title" className="mt-1 flex items-center gap-2 text-xl font-semibold text-foreground">
              <Globe2 className="h-5 w-5 text-primary" />
              Live Website SEO Audit
            </h2>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              Crawls the public PainFix website and checks real page responses, metadata, headings, canonicals, indexing directives and internal links.
            </p>
          </div>
          <Button onClick={() => seoAudit.mutate()} disabled={seoAudit.isPending} className="shrink-0">
            <RefreshCw className={"mr-2 h-4 w-4 " + (seoAudit.isPending ? "animate-spin" : "")} />
            {seoAudit.isPending ? "Scanning live website…" : audit ? "Rescan website" : "Run live SEO audit"}
          </Button>
        </div>

        {seoAudit.isPending && (
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center gap-3 text-sm font-medium text-foreground">
              <RefreshCw className="h-4 w-4 animate-spin text-primary" />
              Crawling sitemap pages and checking internal links.
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              The scan is limited to the PainFix domain and checks up to 25 sitemap pages plus 20 internal links.
            </p>
            <div className="mt-4 space-y-2">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-4/5" />
              <Skeleton className="h-3 w-3/5" />
            </div>
          </div>
        )}

        {!audit && !seoAudit.isPending && (
          <div className="rounded-xl border border-dashed border-border bg-card p-6">
            <div className="flex items-start gap-3">
              <Globe2 className="mt-0.5 h-5 w-5 text-muted-foreground" />
              <div>
                <h3 className="font-semibold text-foreground">No live scan has been run in this session</h3>
                <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                  Start a scan to retrieve current website findings. The report will show the affected URL, severity, observed evidence and the recommended correction.
                </p>
              </div>
            </div>
          </div>
        )}

        {audit && (
          <>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Clock3 className="h-3.5 w-3.5" />
                Last scanned {new Intl.DateTimeFormat("en-PK", { dateStyle: "medium", timeStyle: "short" }).format(new Date(audit.scannedAt))}
              </span>
              <span>{audit.pagesScanned} pages checked</span>
              <span>{audit.linksChecked} internal links checked</span>
              <Badge variant="outline">Live crawl</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {(["critical", "high", "medium", "low"] as const).map((severity) => (
                <div key={severity} className="rounded-lg border border-border bg-card px-4 py-3">
                  <p className="text-xs capitalize text-muted-foreground">{severity} issues</p>
                  <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">{severityCounts[severity] ?? 0}</p>
                </div>
              ))}
            </div>

            {audit.warnings.length > 0 && (
              <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-4">
                <div className="flex items-center gap-2 font-medium text-foreground">
                  <AlertTriangle className="h-4 w-4 text-amber-600" />
                  Scan notes
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                  {audit.warnings.map((warning) => <li key={warning}>{warning}</li>)}
                </ul>
              </div>
            )}

            {findings.length === 0 ? (
              <div className="rounded-lg border border-border bg-card p-5">
                <h3 className="font-semibold text-foreground">No issues detected in the checked pages</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  This means the current crawl did not detect the listed technical or on-page problems. It does not confirm Google indexing, rankings or Core Web Vitals.
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div>
                    <h3 className="font-semibold text-foreground">Detected SEO issues</h3>
                    <p className="text-xs text-muted-foreground">{findings.length} findings from the current live scan</p>
                  </div>
                  <Badge variant="outline">{findings.length} total</Badge>
                </div>
                <div className="divide-y divide-border">
                  {findings.map((finding) => (
                    <article key={finding.id} className="space-y-3 p-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={severityVariant(finding.severity)} className="capitalize">{finding.severity}</Badge>
                        <Badge variant="outline" className="capitalize">{finding.category.replace("-", " ")}</Badge>
                        <h4 className="font-semibold text-foreground">{finding.issue}</h4>
                      </div>
                      <a
                        href={finding.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex max-w-full items-center gap-1 break-all text-xs font-medium text-primary hover:underline"
                      >
                        {finding.url}
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                      <div className="grid gap-3 md:grid-cols-2">
                        <div className="rounded-md bg-muted/50 p-3">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Evidence</p>
                          <p className="mt-1 break-words text-sm text-foreground">{finding.evidence}</p>
                        </div>
                        <div className="rounded-md bg-muted/50 p-3">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Recommended action</p>
                          <p className="mt-1 text-sm text-foreground">{finding.recommendation}</p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        <p className="text-xs leading-5 text-muted-foreground">
          Audit scope: live HTML and HTTP crawl only. Google index coverage, impressions, clicks and rankings require connected Search Console data. Core Web Vitals require field or lab performance data; the crawl's response-time check is not a CWV score.
        </p>
      </section>
    </div>
  );
}

function BreakdownCard({
  title,
  data,
  color,
}: {
  title: string;
  data: Record<string, number>;
  color: string;
}) {
  const entries = Object.entries(data).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...entries.map(([, v]) => v));
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="h-4 w-4 text-muted-foreground" />
        <h2 className="font-heading text-base font-bold text-foreground">{title}</h2>
      </div>
      {entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">No data yet.</p>
      ) : (
        <ul className="space-y-3">
          {entries.map(([label, value]) => (
            <li key={label}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="capitalize text-foreground">{label}</span>
                <span className="font-semibold text-muted-foreground">{value}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div className={"h-full rounded-full " + color} style={{ width: (value / max) * 100 + "%" }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
