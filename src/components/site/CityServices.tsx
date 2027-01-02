import { ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { CLINIC_ADDRESS, MAP_DIRECTIONS_URL, OPENING_HOURS } from "./constants";

export function CityServices() {
  return (
    <section
      id="city-services"
      aria-labelledby="city-services-heading"
      className="home-section scroll-mt-24 bg-background text-foreground"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className="max-w-3xl">
            <p className="home-eyebrow">
              <span aria-hidden="true" /> Visit our clinic
            </p>
            <h2
              id="city-services-heading"
              className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-primary sm:text-4xl"
            >
              PainFix Physiotherapy Clinic in Shalimar Colony, Multan
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
              Find our clinic, check the opening hours and request an in-clinic appointment. Home
              physiotherapy is explained separately in the home-visit section.
            </p>
          </div>
          <div className="border-l-2 border-secondary pl-5">
            <p className="flex items-start gap-3 text-sm leading-7 text-foreground sm:text-base">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
              <span>{CLINIC_ADDRESS}</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-foreground">
              {OPENING_HOURS.map((hours) => (
                <span key={hours.days} className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-secondary" aria-hidden="true" />
                  {hours.days}: {hours.time}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/book-appointment?service=clinic"
                data-cta-location="homepage_clinic_location"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-secondary px-4 py-2.5 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Request a clinic appointment <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={MAP_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary/30 px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Get directions <MapPin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
