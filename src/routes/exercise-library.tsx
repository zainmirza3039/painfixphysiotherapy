import { createFileRoute } from "@tanstack/react-router";
import { PageLayout } from "@/components/site/PageLayout";
import { ExerciseVideoLibrary } from "@/components/site/ExerciseVideoLibrary";
import { pageMeta, canonical, breadcrumbLd } from "@/lib/seo";
import { SITE_URL } from "@/components/site/constants";

const path = "/exercise-library";

export const Route = createFileRoute("/exercise-library")({
  head: () => ({
    meta: pageMeta({
      title: "Physiotherapy Exercise Video Library | PainFix Multan",
      description:
        "Watch selected exercise demonstrations for back pain, neck pain, sciatica, shoulder and knee rehabilitation, stroke recovery and postnatal exercise, alongside clinical guidance from PainFix Physiotherapy Clinic in Multan.",
      path,
    }),
    links: canonical(path),
    scripts: [
      breadcrumbLd([
        { label: "Home", path: "/" },
        { label: "Exercise Library", path },
      ]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "PainFix Physiotherapy Exercise Video Library",
          description:
            "Selected exercise demonstrations paired with PainFix clinical guidance.",
          url: `${SITE_URL}${path}`,
          publisher: { "@type": "MedicalClinic", name: "PainFix Physiotherapy Clinic" },
        }),
      },
    ],
  }),
  component: ExerciseLibraryPage,
});

function ExerciseLibraryPage() {
  return (
    <PageLayout>
      <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-secondary">
            PainFix Physiotherapy Clinic · Multan
          </p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold text-foreground sm:text-4xl">
            Exercise Video Library
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Clear demonstrations to support our condition guides and rehabilitation advice.
            Start with the relevant PainFix article for exercise selection, dosage and precautions.
          </p>
        </header>
        <ExerciseVideoLibrary />
        <aside className="border-l-4 border-secondary bg-surface p-5">
          <h2 className="font-semibold text-foreground">Exercise safety</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            These videos show general movement examples. They do not diagnose the cause of pain or
            determine whether an exercise is suitable for you. Stop if symptoms spread, new
            numbness or weakness develops, and seek an appropriate clinical assessment.
          </p>
        </aside>
      </div>
    </PageLayout>
  );
}
