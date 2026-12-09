import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarCheck, Phone, Building2, House, Video } from "lucide-react";
import { ConditionFirstBookingWizard } from "@/components/site/ConditionFirstBookingWizard";
import { PageHero } from "@/components/site/PageHero";
import { PageLayout } from "@/components/site/PageLayout";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_CONSULT_URL } from "@/components/site/constants";
import { parseBookingSearch } from "@/lib/city-booking";
import type { BookingService } from "@/lib/city-booking";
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
const SERVICE_OPTIONS: {
  value: BookingService;
  label: string;
  description: string;
  icon: typeof Building2;
}[] = [
  {
    value: "clinic",
    label: "Clinic Visit",
    description: "Visit our Multan clinic",
    icon: Building2,
  },
  {
    value: "home_visit",
    label: "Home Visit",
    description: "Physiotherapy at your home",
    icon: House,
  },
  {
    value: "online",
    label: "Online Consultation",
    description: "Discuss your needs online",
    icon: Video,
  },
];
function BookAppointmentPage() {
  const { service } = Route.useSearch();
  const [selectedService, setSelectedService] = useState<BookingService | undefined>(service);
  return (
    <PageLayout>
      <PageHero
        eyebrow="PainFix Physiotherapy Clinic · Multan"
        title="Book Your Physiotherapy Appointment in Multan"
        image={serviceImages["home-physiotherapy"]}
        imageAlt="Physiotherapist delivering an individualised physiotherapy session"
        subtitle="Arrange care at our Multan clinic, request a home visit, or enquire about an online consultation."
        icon={<CalendarCheck className="h-7 w-7" aria-hidden="true" />}
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Book an appointment", path: "/book-appointment" },
        ]}
        showActions={false}
      />
      <section id="booking-selector" className="scroll-mt-24 py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3 sm:grid-cols-3">
            {SERVICE_OPTIONS.map(({ value, label, description, icon: Icon }) => {
              const selected = selectedService === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedService(value)}
                  className={`flex min-h-24 items-center gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${selected ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/50"}`}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground">{label}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{description}</span>
                  </span>
                </button>
              );
            })}
          </div>
          {selectedService && (
            <div className="mt-6">
              <ConditionFirstBookingWizard key={selectedService} initialService={selectedService} />
            </div>
          )}
          <aside className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <span>Need help?</span>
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
