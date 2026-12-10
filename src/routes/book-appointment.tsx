import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Clock, Phone } from "lucide-react";
import { ConditionFirstBookingWizard } from "@/components/site/ConditionFirstBookingWizard";
import { PageHero } from "@/components/site/PageHero";
import { PageLayout } from "@/components/site/PageLayout";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_CONSULT_URL } from "@/components/site/constants";
import { parseBookingSearch } from "@/lib/city-booking";
import { getPublicClinicianBySlug } from "@/lib/public-clinicians";
import { toClinicianView } from "@/lib/clinician-view";
import { breadcrumbLd, canonical, pageMeta } from "@/lib/seo";
import { serviceImages } from "@/data/serviceImages";
const TITLE = "Book Physiotherapy in Multan | PainFix";
const DESCRIPTION =
  "Book a PainFix clinic appointment, request a home visit in Multan, or enquire about online consultation availability.";
export const Route = createFileRoute("/book-appointment")({
  validateSearch: parseBookingSearch,
  loaderDeps: ({ search }) => ({ clinicianSlug: search.clinician }),
  loader: async ({ deps }) =>
    deps.clinicianSlug ? getPublicClinicianBySlug(deps.clinicianSlug) : null,
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: "/book-appointment" }),
    links: canonical("/book-appointment"),
    scripts: [
      breadcrumbLd([
        { label: "Home", path: "/" },
        { label: "Book an appointment", path: "/book-appointment" },
      ]),
    ],
  }),
  component: BookAppointmentPage,
});
function BookAppointmentPage() {
  const { city, service } = Route.useSearch();
  const selectedProfile = Route.useLoaderData();
  const selectedClinician = selectedProfile ? toClinicianView(selectedProfile) : null;
  const consultationHours = selectedClinician?.consultationHoursEnabled
    ? (selectedClinician.consultationHours ?? [])
    : [];
  return (
    <PageLayout>
      <PageHero
        eyebrow={
          selectedClinician ? `Booking with ${selectedClinician.name}` : "Find the right care"
        }
        title={
          selectedClinician
            ? `Book an appointment with ${selectedClinician.name}`
            : "Your city. Your way to better movement."
        }
        image={serviceImages["home-physiotherapy"]}
        imageAlt="Physiotherapist delivering an individualised physiotherapy session"
        subtitle={
          selectedClinician
            ? "Review this clinician's published consultation hours, then share your appointment request."
            : "Book a Multan clinic appointment or home visit, or enquire about online physiotherapy consultation availability. Start by choosing your city."
        }
        icon={<CalendarCheck className="h-7 w-7" aria-hidden="true" />}
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Book an appointment", path: "/book-appointment" },
        ]}
        primaryAction={{ href: "#booking-selector", label: "Choose your appointment" }}
        showActions={false}
      />
      <section id="booking-selector" className="scroll-mt-24 py-10 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {selectedClinician && (
            <section
              aria-labelledby="selected-clinician-hours"
              className="mb-6 border-l-4 border-brand-green bg-card px-5 py-4 sm:px-6"
            >
              <h2
                id="selected-clinician-hours"
                className="flex items-center gap-2 font-heading text-xl font-bold text-foreground"
              >
                <Clock className="h-5 w-5 text-primary" />
                {selectedClinician.name}'s Consultation Hours
              </h2>
              {consultationHours.length > 0 ? (
                <>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                    {consultationHours.map((hours) => (
                      <li key={hours}>{hours}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs text-muted-foreground">
                    These are the clinician's published consultation hours. Your requested
                    appointment is confirmed only after the clinic responds.
                  </p>
                </>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Consultation hours have not been published for this clinician yet. Contact PainFix
                  to confirm available times before submitting your request.
                </p>
              )}
            </section>
          )}
          <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">
            {selectedClinician
              ? `Request an appointment with ${selectedClinician.name}`
              : "Start your appointment enquiry"}
          </h2>
          <div className="rounded-xl border border-border bg-card p-4 shadow-soft sm:p-7">
            <ConditionFirstBookingWizard
              initialCity={city}
              initialService={service}
              // Preserve the selected clinician's direct WhatsApp handoff.
              whatsappUrl={
                selectedClinician?.whatsapp
                  ? `https://wa.me/${selectedClinician.whatsapp}`
                  : undefined
              }
            />
          </div>
          <aside className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <span>Need help choosing?</span>
            <a
              href={WHATSAPP_CONSULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center font-semibold text-primary underline"
            >
              WhatsApp the PainFix clinic
            </a>
            <a
              href={PHONE_TEL}
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {PHONE_DISPLAY}
            </a>
          </aside>
        </div>
      </section>
    </PageLayout>
  );
}
