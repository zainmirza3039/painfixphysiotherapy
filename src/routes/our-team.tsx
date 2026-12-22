import { createFileRoute } from "@tanstack/react-router";
import { MeetDoctors } from "@/components/site/MeetDoctors";
import { PageCTA } from "@/components/site/PageCTA";
import { PageHero } from "@/components/site/PageHero";
import { PageLayout } from "@/components/site/PageLayout";
import { breadcrumbLd, canonical, pageMeta } from "@/lib/seo";
import { listPublicClinicians } from "@/lib/public-clinicians";
import { toClinicianView } from "@/lib/clinician-view";
import { SITE_URL } from "@/components/site/constants";
import { serviceImages } from "@/data/serviceImages";

const TITLE = "Our Physiotherapy Team in Multan | PainFix";
const DESCRIPTION =
  "Meet the physiotherapists and Doctors of Physical Therapy at PainFix Physiotherapy Clinic in Multan.";

export const Route = createFileRoute("/our-team")({
  loader: () => listPublicClinicians(),
  head: ({ loaderData }) => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/our-team" }),
    links: canonical("/our-team"),
    scripts: [
      breadcrumbLd([
        { label: "Home", path: "/" },
        { label: "Our Team", path: "/our-team" },
      ]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Published PainFix Physiotherapy Clinicians",
          itemListElement: (loaderData ?? []).map((profile, index) => {
            const clinician = toClinicianView(profile);
            const url = `${SITE_URL}/${clinician.slug}`;
            return {
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "Person",
                "@id": `${url}#person`,
                name: clinician.fullName,
                url,
                jobTitle: clinician.role,
                worksFor: { "@id": `${SITE_URL}/#clinic` },
              },
            };
          }),
        }),
      },
    ],
  }),
  component: OurTeamPage,
});

function OurTeamPage() {
  const profiles = Route.useLoaderData();
  return (
    <PageLayout>
      <PageHero
        eyebrow="The clinicians"
        title="Our Physiotherapy Team in Multan"
        image={serviceImages["manual-therapy"]}
        imageAlt="Physiotherapist working with a patient during a clinical assessment and treatment session"
        subtitle="Meet the PainFix clinicians and review each physiotherapist’s profile, qualifications and areas of practice."
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Our Team", path: "/our-team" },
        ]}
      />
      <section aria-labelledby="team-care-approach" className="bg-background py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2
            id="team-care-approach"
            className="font-heading text-xl font-semibold text-foreground"
          >
            How our physiotherapy team approaches care
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            PainFix Physiotherapy Clinic’s team provides assessment-led physiotherapy and
            rehabilitation in Multan. Individual clinician profiles list published qualifications,
            clinical interests and available appointment modes, so patients can review relevant
            information before requesting care.
          </p>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            An initial assessment considers symptom history, relevant medical background, movement
            and functional limitations, and the patient’s goals. The physiotherapist explains the
            findings and suitable treatment options, then reviews the plan as the patient responds.
            When a concern falls outside a clinician’s scope or needs medical investigation, further
            medical assessment or referral may be recommended.
          </p>
        </div>
      </section>
      <MeetDoctors initialProfiles={profiles} />
      <PageCTA title="Talk with the PainFix team." />
    </PageLayout>
  );
}
