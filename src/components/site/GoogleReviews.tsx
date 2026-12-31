import { useEffect, useRef } from "react";
import { ExternalLink } from "lucide-react";
import { Reveal } from "./Reveal";
import { GoogleReviewButton, GoogleG } from "./GoogleReviewButton";
import { GOOGLE_BUSINESS_PROFILE_URL } from "./constants";

export function GoogleReviews() {
  const embedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const embed = embedRef.current;
    if (!embed) return;

    const loadWidget = () => {
      if (document.querySelector('script[data-painfix-grwidget="true"]')) return;
      const script = document.createElement("script");
      script.src = "https://grwidget.com/v1/grwidget.js";
      script.async = true;
      script.dataset.painfixGrwidget = "true";
      document.body.appendChild(script);
    };

    if (!("IntersectionObserver" in window)) {
      loadWidget();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadWidget();
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(embed);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="testimonials"
      className="home-section home-trust-section home-trust-section--reviews scroll-mt-24 bg-surface"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="home-trust-section__header mb-9 grid gap-4 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-12">
          <div>
            <p className="home-eyebrow">
              <span aria-hidden="true" /> Patient feedback
            </p>
            <h2 className="home-section-title mt-4">Feedback on Google.</h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground">
            Read patient feedback on our Google Business Profile. The live review feed is provided
            by Google’s review partner; if it does not load on your device, use the profile link to
            see the current reviews directly on Google.
          </p>
        </div>

        <Reveal anim="up">
          <div className="home-review-summary home-review-panel">
            <div className="flex items-center gap-4">
              <GoogleG className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-semibold text-foreground">PainFix on Google</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Google patient reviews and ratings
                </p>
              </div>
            </div>

            <div
              ref={embedRef}
              className="grwidget-embed mt-6 w-full"
              data-grwidget-key="swUmP1Xp4nnfkHNj3Ie8f2GW"
              aria-label="Live Google patient reviews"
            />
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Review availability and displayed content are controlled by Google and the review feed
              provider.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={GOOGLE_BUSINESS_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                View Google profile <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <GoogleReviewButton variant="outline" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
