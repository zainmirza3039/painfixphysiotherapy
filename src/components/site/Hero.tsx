import { CalendarDays, Clock3, MapPin } from "lucide-react";
import painfixSign960 from "@/assets/painfix-sign-960.webp";
import painfixSign1800 from "@/assets/painfix-sign-1800.webp";

const SIGN_SRCSET = `${painfixSign960} 960w, ${painfixSign1800} 1800w`;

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
        <h1 id="home-heading" className="home-hero__heading home-hero__heading--top">
          Physiotherapist in <span className="home-hero__accent">Multan.</span>
        </h1>
        <div
          className="home-hero__topics"
          role="group"
          aria-label="Common conditions assessed at PainFix"
        >
          <div className="home-hero__topics-track">
            <div className="home-hero__topics-group">
              {[
                "Disc-related pain",
                "Sciatica",
                "Back pain",
                "Neck pain",
                "Knee pain",
                "Sports injuries",
              ].map((topic) => (
                  <span key={topic}>{topic}</span>
                ),
              )}
            </div>
            <div className="home-hero__topics-group" aria-hidden="true" inert>
              {[
                "Disc-related pain",
                "Sciatica",
                "Back pain",
                "Neck pain",
                "Knee pain",
                "Sports injuries",
              ].map((topic) => (
                  <span key={topic}>{topic}</span>
                ),
              )}
            </div>
          </div>
        </div>
        <div className="home-hero__content">
          <div className="home-hero__actions">
            <a
              href="/book-appointment?service=clinic"
              className="home-hero__appointment"
              data-cta-location="homepage_hero_clinic"
            >
              <CalendarDays className="h-4 w-4" aria-hidden="true" /> Request a clinic appointment
            </a>
            <a
              href="/book-appointment?service=home_visit"
              className="home-hero__home-visit"
              data-cta-location="homepage_hero_home_visit"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" /> Request a home visit
            </a>
          </div>

          <p className="home-hero__request-note">
            Send an appointment request. Our team will confirm availability.
          </p>

          <div className="home-hero__details">
            <span>
              <MapPin className="home-hero__detail-icon h-4 w-4 shrink-0" aria-hidden="true" />
              Shalimar Colony, Multan
            </span>
            <span>
              <Clock3 className="home-hero__detail-icon h-4 w-4 shrink-0" aria-hidden="true" />
              Mon–Sat, 11:00 AM–4:00 PM
            </span>
          </div>
          <p className="home-hero__hours-note">Sunday by appointment</p>
        </div>
      </div>
    </section>
  );
}
