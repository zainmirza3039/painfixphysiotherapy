import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ClipboardList,
  PhoneCall,
  CalendarCheck,
  Home as HomeIcon,
  Stethoscope,
  HeartPulse,
  MapPin,
  MessageCircle,
  Phone,
  CheckCircle2,
  BadgeDollarSign,
  Plus,
  Minus,
} from "lucide-react";
import { useState } from "react";
import homeVisitImg from "@/assets/home-visit.webp";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Reveal } from "@/components/site/Reveal";
import { HomeVisitForm } from "@/components/site/HomeVisitForm";
import { useI18n } from "@/i18n/LanguageProvider";
import { WHATSAPP_URL, PHONE_TEL, PHONE_DISPLAY, SITE_URL } from "@/components/site/constants";
import { SERVICE_FEES } from "@/data/serviceFees";
import { pageMeta, canonical, breadcrumbLd } from "@/lib/seo";

const TITLE = "Home Physiotherapy in Multan | PainFix Clinic";
const DESCRIPTION =
  "Home visit physiotherapy in Multan for PKR 2,500, including one treatment session and travel. Check coverage in Shalimar, DHA, Bosan Road and Wapda Town.";

export const Route = createFileRoute("/home-visit")({
  head: () => ({
    meta: pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/home-visit",
      image: `${SITE_URL}/painfix-logo.png`,
    }),
    links: canonical("/home-visit"),
    scripts: [
      breadcrumbLd([
        { label: "Home", path: "/" },
        { label: "Home Physiotherapy in Multan", path: "/home-visit" },
      ]),
    ],
  }),
  component: HomeVisitPage,
});

const stepIcons = [ClipboardList, PhoneCall, CalendarCheck, HomeIcon, Stethoscope, HeartPulse];

function HomeVisitPage() {
  const { t, lang } = useI18n();
  const hv = t.homeVisit;
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="overflow-hidden border-b border-border bg-background pt-28 pb-14 sm:pt-36">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Reveal anim="up">
              <span className="inline-flex items-center gap-2 border-l-2 border-brand-green bg-accent/60 px-3 py-1.5 text-sm font-semibold text-accent-foreground">
                <HomeIcon className="h-4 w-4 text-secondary" /> {hv.hero.badge}
              </span>
              <h1 className="mt-6 max-w-[18ch] text-balance font-heading text-[clamp(2.5rem,5.5vw,4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-foreground">
                {hv.hero.title}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {hv.hero.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#request"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <HeartPulse className="h-4 w-4" /> {t.actions.requestVisit}
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-md border border-secondary/60 bg-background px-5 py-3 text-sm font-semibold text-secondary transition-colors hover:border-secondary hover:bg-secondary hover:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" /> {t.actions.whatsapp}
                </a>
                <a
                  href={PHONE_TEL}
                  className="inline-flex min-h-12 items-center gap-2 rounded-md border border-border bg-background px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <Phone className="h-4 w-4" /> {t.actions.callNow}
                </a>
              </div>
            </Reveal>

            <Reveal anim="right">
              <div className="overflow-hidden rounded-lg border-l-[5px] border-l-brand-green bg-surface">
                <img
                  src={homeVisitImg}
                  alt="PainFix physiotherapist providing an in-home physiotherapy assessment and rehabilitation session"
                  width={1280}
                  height={960}
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Intro */}
        <section className="py-8">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal anim="up">
              <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                {hv.intro.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {hv.intro.body}
              </p>
              <Link
                to="/services/$slug"
                params={{ slug: "home-physiotherapy" }}
                className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4"
              >
                View home physiotherapy service details
              </Link>
            </Reveal>
          </div>
        </section>

        {/* Suitable for */}
        <section className="py-10">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal anim="up">
              <h2 className="text-center font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                {hv.suitableTitle}
              </h2>
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {t.homePhysio.suitable.map((item, i) => (
                <Reveal anim="up" key={item}>
                  <div className="hover-lift flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-secondary" />
                    <span className="text-sm font-medium text-foreground">{item}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Related condition guides: contextual links for home-visit enquiries */}
        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal anim="up">
              <div className="max-w-3xl">
                <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                  {lang === "ur"
                    ? "گھر پر وزٹ سے متعلق فزیوتھراپی گائیڈز"
                    : "Physiotherapy guides for common home-visit needs"}
                </h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {lang === "ur"
                    ? "اگر آپ کمر درد، سائٹیکا، گھٹنے کے درد یا ڈسک سے متعلق علامات کے لیے گھر پر فزیوتھراپی پر غور کر رہے ہیں تو پہلے ان گائیڈز سے بنیادی معلومات حاصل کریں۔ گھر وزٹ کی موزونیت کا فیصلہ مریض کی انفرادی تشخیص کے بعد کیا جاتا ہے۔"
                    : "Considering a home physiotherapy visit for back pain, sciatica, knee pain or disc-related symptoms? These condition guides explain the relevant rehabilitation pathway. Whether a home visit is suitable is confirmed after considering the patient's individual needs."}
                </p>
              </div>
            </Reveal>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/conditions/$slug"
                params={{ slug: "back-pain" }}
                className="inline-flex min-h-11 items-center rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {lang === "ur" ? "کمر درد" : "Back pain"}
              </Link>
              <Link
                to="/conditions/$slug"
                params={{ slug: "sciatica" }}
                className="inline-flex min-h-11 items-center rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {lang === "ur" ? "سائٹیکا" : "Sciatica"}
              </Link>
              <Link
                to="/conditions/$slug"
                params={{ slug: "knee-pain" }}
                className="inline-flex min-h-11 items-center rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {lang === "ur" ? "گھٹنے کا درد" : "Knee pain"}
              </Link>
              <Link
                to="/conditions/$slug"
                params={{ slug: "slipped-disc" }}
                className="inline-flex min-h-11 items-center rounded-md border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {lang === "ur" ? "سلپ ڈسک" : "Slipped disc"}
              </Link>
            </div>
          </div>
        </section>

        {/* How it works — timeline */}
        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <Reveal anim="up">
              <div className="text-center">
                <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                  {hv.how.title}
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{hv.how.subtitle}</p>
              </div>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {hv.how.steps.map((step, i) => {
                const Icon = stepIcons[i] ?? ClipboardList;
                return (
                  <Reveal anim="up" key={step.title}>
                    <div className="hover-lift relative h-full rounded-xl border border-border bg-card p-6 shadow-soft">
                      <span className="absolute end-5 top-5 font-heading text-4xl font-extrabold text-primary/70">
                        {i + 1}
                      </span>
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/12 text-primary">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="mt-4 font-heading font-bold text-foreground">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {step.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Service areas + Scheduling */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Reveal anim="left">
              <div className="h-full rounded-xl border border-border bg-card p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-secondary/12 text-secondary">
                  <MapPin className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold text-foreground">
                  {hv.areas.title}
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  {lang === "ur"
                    ? "PainFix ملتان میں گھر پر فزیوتھراپی وزٹس فراہم کرتا ہے۔ اپنا علاقہ یا مکمل پتہ بھیجیں تاکہ ہم آپ کے مقام کے لیے سفری کوریج اور فزیوتھراپسٹ کی دستیابی کی تصدیق کر سکیں۔"
                    : "PainFix arranges home physiotherapy visits across Multan. Share your area or full address so the team can confirm travel coverage and physiotherapist availability before scheduling."}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {lang === "ur"
                    ? "رائل آرچرڈ، ڈی ایچ اے ملتان، بوسن روڈ، ایم ڈی اے چوک، نگانہ چوک، واپڈا ٹاؤن اور شالیمار کالونی سمیت تمام علاقے شامل ہیں۔ وزٹ کی تصدیق مقام اور شیڈول کے مطابق ہوگی۔"
                    : "Coverage includes areas such as Royal Orchard, DHA Multan, Bosan Road, MDA Chowk, Nagana Chowk, Wapda Town and Shalimar Colony. Every visit is confirmed according to location and scheduling availability."}
                </p>
              </div>
            </Reveal>
            <Reveal anim="right">
              <div className="h-full rounded-xl border border-border bg-card p-8 shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/12 text-primary">
                  <CalendarCheck className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold text-foreground">
                  {hv.scheduling.title}
                </h2>
                <p className="mt-3 text-base text-muted-foreground">{hv.scheduling.subtitle}</p>
                <ul className="mt-4 space-y-2">
                  {hv.scheduling.ways.map((w) => (
                    <li
                      key={w}
                      className="flex items-center gap-2 text-sm font-medium text-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" /> {w}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Pricing */}
        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal anim="up">
              <div className="text-center">
                <span className="grid mx-auto h-12 w-12 place-items-center rounded-2xl bg-secondary/12 text-secondary">
                  <BadgeDollarSign className="h-6 w-6" />
                </span>
                <h2 className="mt-4 font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                  {hv.pricing.title}
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{hv.pricing.subtitle}</p>
              </div>
            </Reveal>
            <Reveal anim="up">
              <article className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-7">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    {hv.pricing.label}
                  </h3>
                  <p className="font-heading text-3xl font-semibold text-primary">
                    {SERVICE_FEES.homeVisit.displayPrice}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {hv.pricing.inclusions}
                </p>
              </article>
            </Reveal>
          </div>
        </section>

        {/* Request form */}
        <section id="request" className="py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal anim="up">
              <div className="rounded-xl border border-border bg-card p-6 shadow-card sm:p-9">
                <h2 className="font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                  {hv.form.title}
                </h2>
                <p className="mt-2 text-muted-foreground">{hv.form.subtitle}</p>
                <div className="mt-7">
                  <HomeVisitForm />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal anim="up">
              <h2 className="text-center font-heading text-2xl font-extrabold text-foreground sm:text-3xl">
                {hv.faq.title}
              </h2>
            </Reveal>
            <div className="mt-10 space-y-3">
              {hv.faq.items.map((item, i) => {
                const open = openFaq === i;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : i)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
                      aria-expanded={open}
                    >
                      <span className="font-heading font-semibold text-foreground">{item.q}</span>
                      {open ? (
                        <Minus className="h-5 w-5 shrink-0 text-primary" />
                      ) : (
                        <Plus className="h-5 w-5 shrink-0 text-primary" />
                      )}
                    </button>
                    {open && (
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal anim="up">
              <div className="relative overflow-hidden rounded-xl bg-primary px-6 py-14 text-center shadow-card sm:px-12">
                <h2 className="font-heading text-3xl font-extrabold text-primary-foreground sm:text-4xl">
                  {t.actions.bookHomeVisit}
                </h2>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a
                    href="#request"
                    className="ripple inline-flex items-center gap-2 rounded-2xl bg-background px-6 py-3.5 text-sm font-semibold text-primary shadow-soft transition-transform hover:scale-105"
                  >
                    <HeartPulse className="h-4 w-4" /> {t.actions.requestVisit}
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-2xl border border-primary-foreground/40 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                  >
                    <MessageCircle className="h-4 w-4" /> {t.actions.whatsapp}
                  </a>
                  <a
                    href={PHONE_TEL}
                    className="inline-flex items-center gap-2 rounded-2xl border border-primary-foreground/40 px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                  >
                    <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
