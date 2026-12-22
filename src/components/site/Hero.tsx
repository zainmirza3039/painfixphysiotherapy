import { ArrowUpRight, CalendarDays, Clock3, MapPin, Navigation } from "lucide-react";
import painfixSign960 from "@/assets/painfix-sign-960.webp";
import painfixSign1800 from "@/assets/painfix-sign-1800.webp";
import { MAP_DIRECTIONS_URL } from "./constants";

const SIGN_SRCSET = painfixSign960 + " 960w, " + painfixSign1800 + " 1800w";

export function Hero() {
  return (
    <section id="home" aria-labelledby="home-heading" className="home-hero scroll-mt-24">
      <img
        className="home-hero__background"
        src={painfixSign1800}
        srcSet={SIGN_SRCSET}
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={1800}
        height={2334}
        fetchPriority="high"
        loading="eager"
        decoding="async"
      />
      <div className="home-hero__inner">
        <div className="home-hero__copy">
          <p className="home-hero__eyebrow">
            <span aria-hidden="true" />
            <span>PainFix Physiotherapy Clinic</span>
            <span className="home-hero__eyebrow-divider">/</span>
            <span>Multan</span>
          </p>
          <h1 id="home-heading" className="home-hero__heading">
            <span className="home-hero__title-line">Physiotherapist in</span>
            <span className="home-hero__accent">Multan</span>
          </h1>
          <p className="home-hero__description">
            PainFix Physiotherapy Clinic provides assessment-led care for back and neck pain,
            sciatica, sports injuries and stroke rehabilitation in Shalimar Colony, Multan.
            Appointments are available at the clinic, through home visits and by video
            consultation; our team confirms clinician availability and the appropriate appointment
            option before booking.
          </p>

          <div className="home-hero__actions">
            <a
              href="/book-appointment?service=clinic"
              className="home-hero__appointment"
              data-cta-location="homepage_hero_clinic"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              Request a clinic appointment
              <ArrowUpRight className="home-hero__action-arrow h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/book-appointment?service=home_visit"
              className="home-hero__home-visit"
              data-cta-location="homepage_hero_home_visit"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Request a home visit
              <ArrowUpRight className="home-hero__action-arrow h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="home-hero__request-note">
            Send an appointment request. Our team will confirm availability.
          </p>

          <div className="home-hero__details">
            <span>
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              Shalimar Colony, Multan
            </span>
            <span>
              <Clock3 className="h-4 w-4 shrink-0" aria-hidden="true" />
              Mon–Sat, 11:00 AM–4:00 PM
            </span>
            <a href={MAP_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
              <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
              Get directions
            </a>
          </div>
          <p className="home-hero__hours-note">Sunday by appointment</p>
        </div>
      </div>
    </section>
  );
}
