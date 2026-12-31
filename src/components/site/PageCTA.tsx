import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { Reveal } from "./Reveal";
import { WHATSAPP_CONSULT_URL, PHONE_TEL, PHONE_DISPLAY } from "./constants";

interface PageCTAProps {
  title?: string;
  subtitle?: string;
  whatsappUrl?: string | null;
  phoneHref?: string | null;
  phoneDisplay?: string;
  contactName?: string;
}

export function PageCTA({
  title = "Ready to book a physiotherapy assessment?",
  subtitle = "Tell us what you need help with. We will confirm appointment availability and explain the next step before your visit.",
  whatsappUrl = WHATSAPP_CONSULT_URL,
  phoneHref = PHONE_TEL,
  phoneDisplay = PHONE_DISPLAY,
  contactName,
}: PageCTAProps) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal anim="up">
          <div className="overflow-hidden rounded-md border-l-[5px] border-l-brand-green bg-brand-navy px-6 py-12 text-center text-white sm:px-12 sm:py-14">
            <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-[-0.025em] text-white">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-col items-center gap-4">
              {contactName && whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  aria-label="Enquire with clinician on WhatsApp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-glow focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                >
                  <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
                </a>
              ) : (
                <Link
                  to="/book-appointment"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-glow focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                >
                  Book an appointment
                </Link>
              )}
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/80">
                {whatsappUrl && !contactName && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" /> WhatsApp us
                  </a>
                )}
                {phoneHref && (
                  <a
                    href={phoneHref}
                    className="inline-flex min-h-11 items-center gap-1.5 underline decoration-white/40 underline-offset-4 transition-colors hover:text-white"
                  >
                    <Phone className="h-4 w-4" /> Call {phoneDisplay || contactName || "the clinic"}
                  </a>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
