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
  title = "Have a question about your recovery?",
  subtitle = "Chat with our physiotherapists on WhatsApp — ask anything, get honest advice, and book only when you're ready.",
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
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  aria-label={contactName ? `Enquire with ${contactName} on WhatsApp` : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-glow focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Consultation
                </a>
              )}
              {phoneHref && (
                <a
                  href={phoneHref}
                  className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-glow focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                >
                  <Phone className="h-4 w-4" /> Call {phoneDisplay || contactName}
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
