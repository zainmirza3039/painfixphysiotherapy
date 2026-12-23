import type { ReactNode } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "./Breadcrumbs";
import { Reveal } from "./Reveal";
import { WHATSAPP_CONSULT_URL, PHONE_TEL } from "./constants";
import type { Crumb } from "@/lib/seo";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumbs: Crumb[];
  icon?: ReactNode;
  image?: string;
  imageAlt?: string;
  imageFit?: "contain" | "cover";
  primaryAction?: { href: string; label: string };
  showActions?: boolean;
  variant?: "default" | "article";
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  crumbs,
  icon,
  image,
  imageAlt = "",
  imageFit = "cover",
  primaryAction,
  showActions = true,
  variant = "default",
}: PageHeroProps) {
  return (
    <section
      className={`public-page-hero ${variant === "article" ? "public-page-hero--article" : ""} pt-28 pb-12 sm:pt-36 sm:pb-16`}
    >
      <div className="public-page-hero__inner mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="public-page-hero__breadcrumbs flex">
          <Breadcrumbs items={crumbs} />
        </div>
        {variant !== "article" && image && (
          <div
            className={`public-page-hero__image mx-auto mb-8 aspect-[16/9] w-full max-w-5xl overflow-hidden bg-surface ${imageFit === "contain" ? "public-page-hero__image--contain" : ""}`}
          >
            <img
              src={image}
              alt={imageAlt}
              width={1440}
              height={810}
              loading="eager"
              decoding="async"
              className={`h-full w-full ${imageFit === "contain" ? "object-contain" : "object-cover"}`}
            />
          </div>
        )}
        <Reveal anim="up">
          {icon && (
            <span className="mx-auto mt-6 grid h-14 w-14 place-items-center rounded-lg bg-accent text-secondary">
              {icon}
            </span>
          )}
          {eyebrow && (
            <span className="public-page-hero__eyebrow mt-6 inline-flex items-center text-xs font-bold uppercase tracking-[0.14em]">
              {eyebrow}
            </span>
          )}
          <h1 className="public-page-hero__title mt-5 max-w-[22ch] text-balance font-heading text-[clamp(2.35rem,5.4vw,4rem)] font-semibold leading-[1.03] tracking-[-0.035em]">
            {title}
          </h1>
          {primaryAction && (
            <div className="mt-4 flex justify-center">
              <a
                href={primaryAction.href}
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                {primaryAction.label}
              </a>
            </div>
          )}
          {subtitle && (
            <p className="public-page-hero__subtitle mt-4 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">
              {subtitle}
            </p>
          )}
          {variant === "article" && image && (
            <div
              className={`public-page-hero__image mx-auto mb-8 aspect-[16/6] w-full max-w-5xl overflow-hidden bg-surface sm:aspect-[16/5] ${imageFit === "contain" ? "public-page-hero__image--contain" : ""}`}
            >
              <img
                src={image}
                alt={imageAlt}
                width={1440}
                height={450}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          )}
          {showActions && (
            <div className="public-page-hero__actions mt-8 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_CONSULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-md bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Consultation
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex min-h-12 items-center gap-2 rounded-md border border-primary/25 bg-background px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Phone className="h-4 w-4" /> Call Now
              </a>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
