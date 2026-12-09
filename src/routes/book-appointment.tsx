import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Phone } from "lucide-react";
import { ConditionFirstBookingWizard } from "@/components/site/ConditionFirstBookingWizard";
import { PageHero } from "@/components/site/PageHero";
import { PageLayout } from "@/components/site/PageLayout";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_CONSULT_URL } from "@/components/site/constants";
import { parseBookingSearch } from "@/lib/city-booking";
import { breadcrumbLd, canonical, pageMeta } from "@/lib/seo";
import { serviceImages } from "@/data/serviceImages";
const TITLE = "Book a Physiotherapy Appointment in Multan | PainFix";
const DESCRIPTION =
  "Book a physiotherapy appointment in Multan with PainFix. Choose a clinic visit, request home physiotherapy, or enquire about an online consultation.";
export const Route = createFileRoute("/book-appointment")({
  validateSearch: parseBookingSearch,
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
  return (
    <PageLayout>
      <PageHero
        eyebrow="PainFix Physiotherapy Clinic · Multan"
        title="Book Your Physiotherapy Appointment in Multan"
        image={serviceImages["home-physiotherapy"]}
        imageAlt="Physiotherapist delivering an individualised physiotherapy session"
        subtitle="Arrange a physiotherapy appointment at our Multan clinic, request a home visit, or enquire about online consultation availability. Choose the care option that suits you."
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
          <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">
            Start your physiotherapy appointment enquiry
          </h2>
          <div className="rounded-xl border border-border bg-card p-4 shadow-soft sm:p-7">
            <ConditionFirstBookingWizard initialCity={city} initialService={service} />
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
