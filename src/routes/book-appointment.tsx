import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Building2, Clock, House, Video } from "lucide-react";
import { ConditionFirstBookingWizard } from "@/components/site/ConditionFirstBookingWizard";
import { PageHero } from "@/components/site/PageHero";
import { PageLayout } from "@/components/site/PageLayout";
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_CONSULT_URL } from "@/components/site/constants";
import { parseBookingSearch } from "@/lib/city-booking";
import { getPublicClinicianBySlug } from "@/lib/public-clinicians";
import { toClinicianView } from "@/lib/clinician-view";
import type { BookingService } from "@/lib/city-booking";
import { breadcrumbLd, canonical, pageMeta } from "@/lib/seo";

const DESCRIPTION =
  "Book a physiotherapy appointment in Multan with PainFix. Choose a clinic visit, request home physiotherapy, or enquire about an online consultation.";

export const Route = createFileRoute("/book-appointment")({
  validateSearch: parseBookingSearch,
  loaderDeps: ({ search }) => ({ clinicianSlug: search.clinician, service: search.service }),
  loader: async ({ deps }) => ({
    clinician: deps.clinicianSlug ? await getPublicClinicianBySlug(deps.clinicianSlug) : null,
    service: deps.service,
  }),
  head: ({ loaderData }) => {
    const clinician = loaderData?.clinician ? toClinicianView(loaderData.clinician) : null;
    const serviceTitles: Record<BookingService, string> = {
      clinic: "Book a Clinic Physiotherapy Appointment in Multan | PainFix",
      home_visit: "Request a Home Physiotherapy Visit in Multan | PainFix",
      online: "Book an Online Physiotherapy Consultation | PainFix",
    };
    const title = clinician
      ? `Book a Physiotherapy Appointment with ${clinician.name} | PainFix`
      : loaderData?.service
        ? serviceTitles[loaderData.service]
        : "Book a Physiotherapy Appointment in Multan | PainFix";
    return {
      meta: pageMeta({ title, description: DESCRIPTION, path: "/book-appointment" }),
      links: canonical("/book-appointment"),
      scripts: [
        breadcrumbLd([
          { label: "Home", path: "/" },
          { label: "Book an appointment", path: "/book-appointment" },
        ]),
      ],
    };
  },
  component: BookAppointmentPage,
});

const SERVICE_OPTIONS: {
  value: BookingService;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: typeof Building2;
}[] = [
  {
    value: "clinic",
    label: "Visit our clinic",
    description: "Come to PainFix in Shalimar Colony, Multan.",
    image:
      "https://vagsksstptqqcloccavs.supabase.co/storage/v1/object/public/site-media/38eeb31e-b843-479d-813c-b6d0c2d39a5b-285388.jpg",
    imageAlt: "PainFix physiotherapist providing in-clinic treatment.",
    icon: Building2,
  },
  {
    value: "home_visit",
    label: "Visit me at home",
    description: "A physiotherapist comes to your home.",
    image:
      "https://vagsksstptqqcloccavs.supabase.co/storage/v1/object/public/site-media/f8642de4-7586-4026-8b5a-cb57628813f0-285387.jpg",
    imageAlt: "PainFix physiotherapist providing a home rehabilitation visit.",
    icon: House,
  },
  {
    value: "online",
    label: "Talk to us online",
    description: "Ask about a video consultation from home.",
    image:
      "https://vagsksstptqqcloccavs.supabase.co/storage/v1/object/public/site-media/c394dee6-c8ed-44dc-9cee-88b362d11dca-285382.jpg",
    imageAlt: "Online physiotherapy video consultation with a physiotherapist.",
    icon: Video,
  },
];

function BookAppointmentPage() {
  const { service } = Route.useSearch();
  const loaderData = Route.useLoaderData();
  const selectedClinician = loaderData.clinician ? toClinicianView(loaderData.clinician) : null;
  const consultationHours = selectedClinician?.consultationHoursEnabled
    ? (selectedClinician.consultationHours ?? [])
    : [];
  const [selectedService, setSelectedService] = useState<BookingService | undefined>(service);

  return (
    <PageLayout>
      <PageHero
        eyebrow={selectedClinician ? `Booking with ${selectedClinician.name}` : undefined}
        title={
          selectedClinician
            ? `Book an appointment with ${selectedClinician.name}`
            : "Book Your Physiotherapy Appointment in Multan"
        }
        subtitle={
          selectedClinician
            ? "Review this clinician's published consultation hours, then share your appointment request."
            : "Choose how you would like to get help. Not sure? Select the option that feels right."
        }
        crumbs={[
          { label: "Home", path: "/" },
          { label: "Book an appointment", path: "/book-appointment" },
        ]}
        showActions={false}
      />
      <section aria-labelledby="appointment-preparation" className="pb-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="border-y border-border py-6">
            <h2 id="appointment-preparation" className="font-heading text-xl font-bold text-foreground">
              What to expect from your PainFix appointment
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Choose a clinic visit, home physiotherapy request or online consultation. The team will
              review the details you submit and contact you to confirm availability; sending a request
              does not itself reserve an appointment. At the first visit, your physiotherapist will
              discuss your symptoms and relevant medical history, assess movement and function, and
              explain the findings and suitable treatment options before agreeing on a plan.
            </p>
            <div className="mt-4 grid gap-5 text-sm leading-6 sm:grid-cols-2">
              <div>
                <h3 className="font-semibold text-foreground">Before your assessment</h3>
                <p className="mt-1 text-muted-foreground">
                  Bring recent investigation reports, a current medication list and any relevant
                  referral or discharge notes. Wear clothing that allows the area being assessed to
                  move comfortably. Tell the physiotherapist about important medical conditions,
                  recent surgery and any new or worsening symptoms.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Clinic location and hours</h3>
                <p className="mt-1 text-muted-foreground">
                  PainFix Physiotherapy Clinic is at Usman Raja Market, near Khair Ul Maarif School,
                  Shalimar Colony, Multan. Clinic appointments are available Monday through Saturday,
                  11:00 AM–4:00 PM. Sunday appointments are by arrangement. Home visits and online
                  consultations are requested separately using the options below.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="booking-selector" className="scroll-mt-24 pb-8 sm:pb-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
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
          <div className="grid gap-4 sm:grid-cols-3">
            {SERVICE_OPTIONS.map(({ value, label, description, image, imageAlt, icon: Icon }) => {
              const selected = selectedService === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedService(value)}
                  className={`group overflow-hidden rounded-xl border bg-card text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                    selected
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <img
                    src={image}
                    alt={imageAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <span className="flex min-h-[104px] items-start gap-3 p-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-semibold text-foreground">{label}</span>
                      <span className="mt-1 block text-sm leading-5 text-muted-foreground">
                        {description}
                      </span>
                    </span>
                    <span
                      className={`mt-1 h-4 w-4 shrink-0 rounded-full border-2 ${
                        selected
                          ? "border-primary bg-primary ring-2 ring-primary/15"
                          : "border-muted-foreground/40"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              );
            })}
          </div>

          {selectedService && (
            <div className="mt-6">
              <ConditionFirstBookingWizard
                key={selectedService}
                initialService={selectedService}
                whatsappUrl={
                  selectedClinician?.whatsapp
                    ? `https://wa.me/${selectedClinician.whatsapp}`
                    : undefined
                }
              />
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span>Need help choosing?</span>
            <a
              href={WHATSAPP_CONSULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-4"
            >
              WhatsApp us
            </a>
            <span aria-hidden="true">·</span>
            <a href={PHONE_TEL} className="font-semibold text-primary underline underline-offset-4">
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
