import { CalendarDays, MapPin, MessageCircle, Navigation } from "lucide-react";
import { Reveal } from "./Reveal";
import {
  CLINIC_ADDRESS,
  MAP_DIRECTIONS_URL,
  MAP_EMBED_URL,
  WHATSAPP_CONSULT_URL,
} from "./constants";

export function CTA() {
  return (
    <section
      className="home-cta-section home-conversion-section home-conversion-section--final"
      aria-labelledby="clinic-location-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal anim="up">
          <div className="home-cta home-final-cta grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="max-w-2xl">
              <p className="home-eyebrow home-eyebrow--light">
                <span aria-hidden="true" /> Find our clinic
              </p>
              <h2
                id="clinic-location-heading"
                className="home-final-cta__heading mt-4 font-heading text-4xl font-semibold leading-tight tracking-[-0.025em] text-white sm:text-5xl"
              >
                Visit PainFix Physiotherapy Clinic
              </h2>
              <p className="home-final-cta__address mt-4 flex items-start gap-2 text-base leading-7 text-white/80">
                <MapPin className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{CLINIC_ADDRESS}</span>
              </p>
              <div className="home-final-cta__actions mt-6 flex flex-wrap gap-3">
                <a
                  href="/book-appointment?service=clinic"
                  data-cta-location="homepage_final_cta"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                >
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  Request an appointment
                </a>
                <a
                  href={WHATSAPP_CONSULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/55 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/35 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get directions
                </a>
              </div>
            </div>
            <a
              href={MAP_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open directions to PainFix Physiotherapy Clinic on Google Maps"
              className="home-final-cta__map block min-h-56 overflow-hidden rounded-md border border-white/20 bg-white/10 shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy sm:min-h-72"
            >
              <iframe
                src={MAP_EMBED_URL}
                title="Google Maps location of PainFix Physiotherapy Clinic, Shalimar Colony, Multan"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                tabIndex={-1}
                aria-hidden="true"
                className="pointer-events-none h-56 w-full border-0 sm:h-72"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
