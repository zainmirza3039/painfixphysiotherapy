/* eslint-disable prettier/prettier */
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, CheckCircle2, Clock3, MapPin, MessageCircle, Phone, ShieldAlert, ShieldCheck, Stethoscope } from "lucide-react";
import { PageLayout } from "@/components/site/PageLayout";
import { PageHero } from "@/components/site/PageHero";
import { FaqAccordion } from "@/components/site/FaqAccordion";
import { Reveal } from "@/components/site/Reveal";
import { CLINIC_ADDRESS, MAP_DIRECTIONS_URL, OPENING_HOURS, PHONE_DISPLAY, PHONE_TEL, SITE_URL, WHATSAPP_URL } from "@/components/site/constants";
import { listPublicClinicians } from "@/lib/public-clinicians";
import { toClinicianView } from "@/lib/clinician-view";
import { pageMeta, canonical, breadcrumbLd, faqLd } from "@/lib/seo";

const PATH = "/hijama-cupping-therapy-multan";
const TITLE = "Hijama in Multan | Cupping Therapy at PainFix";
const DESCRIPTION = "Looking for Hijama in Multan? Contact PainFix in Shalimar Colony to ask about wet or dry cupping, suitability screening, hygiene precautions and appointments.";
const FAQS = [
  { q: "Where can I get Hijama in Multan?", a: "PainFix Physiotherapy Clinic is at Usman Raja Market, near Khair Ul Maarif School, Shalimar Colony, Multan. Contact the clinic first to confirm current Hijama availability, the practitioner assigned and an appointment time." },
  { q: "Does PainFix offer wet and dry cupping?", a: "The clinic's Hijama service information describes wet and dry cupping. Confirm which method is currently available and suitable for you before booking. Wet cupping breaks the skin and carries additional bleeding and infection risks." },
  { q: "How do I know whether Hijama is suitable for me?", a: "Suitability depends on your health history, medicines, skin condition and reason for treatment. Tell the clinic if you take anticoagulant or antiplatelet medicines, have a bleeding disorder, anaemia, diabetes, impaired sensation, fragile skin, delayed wound healing or are pregnant. Some people should avoid wet cupping or obtain medical advice first." },
  { q: "What hygiene precautions should I ask about?", a: "Ask whether cups and skin-breaking instruments are sterile and single-use, how skin is prepared, how sharps and blood-contaminated waste are disposed of, and how bleeding and wound aftercare are managed. Do not proceed if these points are not clearly explained." },
  { q: "How much does Hijama cost at PainFix?", a: "A Hijama-specific fee is not currently published. Contact PainFix for the current price and confirm what it includes before arranging your appointment. The general clinic consultation fee should not be assumed to be the Hijama treatment price." },
  { q: "Can Hijama replace physiotherapy or medical treatment?", a: "No. Cupping is a complementary option with limited and variable evidence for short-term symptom relief. It does not replace medical assessment, prescribed treatment or an active physiotherapy programme when indicated." },
];

function hasHijamaTraining(profile: ReturnType<typeof toClinicianView>) {
  const evidence = [
    profile.credentials,
    ...profile.specialties,
    ...profile.tags,
    ...profile.profile.qualifications,
    ...profile.profile.expertise,
    ...(profile.profile.training ?? []),
  ];
  return evidence.some((item) => /hijama|cupping/i.test(item));
}

export const Route = createFileRoute("/hijama-cupping-therapy-multan")({
  loader: () => listPublicClinicians(),
  head: () => ({
    meta: pageMeta({ title: TITLE, description: DESCRIPTION, path: PATH }),
    links: canonical(PATH),
    scripts: [
      breadcrumbLd([{ label: "Home", path: "/" }, { label: "Hijama in Multan", path: PATH }]),
      faqLd(FAQS),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Hijama and Cupping Therapy in Multan",
          serviceType: "Wet and dry cupping therapy",
          description: DESCRIPTION,
          url: `${SITE_URL}${PATH}`,
          areaServed: { "@type": "City", name: "Multan" },
          provider: {
            "@type": "MedicalClinic",
            name: "PainFix Physiotherapy Clinic",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Usman Raja Market, Near Khair Ul Maarif School, Shalimar Colony",
              addressLocality: "Multan",
              addressRegion: "Punjab",
              addressCountry: "PK",
            },
            telephone: "+923143039582",
          },
        }),
      },
    ],
  }),
  component: HijamaMultanPage,
});

function HijamaMultanPage() {
  const profiles = Route.useLoaderData();
  const clinicians = profiles.map(toClinicianView)
    .filter((profile) => profile.city?.toLowerCase() === "multan")
    .filter(hasHijamaTraining);
  const whatsappHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    "Assalam-o-alaikum, I am enquiring about Hijama/cupping therapy at PainFix Multan. Please confirm availability, practitioner and relevant training, suitability screening, hygiene precautions, current fee and appointment times.",
  )}`;

  const process = [
    ["1. Enquire", "Confirm current availability, appointment time, practitioner and fee before travelling."],
    ["2. Share your history", "Tell the clinician about symptoms, medical conditions, medicines, allergies, skin problems and previous reactions."],
    ["3. Review suitability", "Discuss wet or dry cupping, likely benefits, evidence limits, risks and alternatives. Give informed consent only if you are comfortable."],
    ["4. Treatment and aftercare", "If suitable, the practitioner explains the procedure, infection-control steps and skin or wound aftercare."],
  ];
  const hygiene = [
    "Sterile, single-use cups or patient-contact components, plus a single-use sterile skin-breaking instrument for wet cupping.",
    "Hand hygiene, appropriate gloves and skin antisepsis before the procedure.",
    "A puncture-resistant sharps container and safe handling of blood-contaminated waste.",
    "Bleeding control, clean dressings and clear wound-care instructions.",
    "A clean treatment surface and no reuse of items intended for single use.",
  ];
  const precautions = [
    "Bleeding disorders, easy bleeding or use of anticoagulant or antiplatelet medicines.",
    "Anaemia, low haemoglobin or a history of significant blood loss.",
    "Active skin infection, open wounds, fragile skin or impaired wound healing.",
    "Reduced sensation, significant vascular problems or poorly controlled diabetes.",
    "Pregnancy, significant chronic illness or current medical instability.",
  ];

  return (
    <PageLayout>
      <PageHero
        eyebrow="Hijama & Cupping Therapy · Multan"
        title="Hijama in Multan at PainFix Physiotherapy Clinic"
        subtitle="Looking for Hijama cupping therapy in Multan? Contact PainFix in Shalimar Colony to confirm availability, discuss whether wet or dry cupping is appropriate, and arrange an appointment after a suitability check."
        crumbs={[{ label: "Home", path: "/" }, { label: "Hijama in Multan", path: PATH }]}
        primaryAction={{ href: whatsappHref, label: "Ask About Hijama Appointments" }}
      />

      <section className="pb-12 sm:pb-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div>
            <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">
              Cupping therapy in Multan: start with suitability, not a routine session
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              PainFix offers Hijama as an optional complementary service. People commonly ask about
              cupping for muscle tightness or musculoskeletal discomfort, but response varies and
              evidence for lasting benefit is limited. A discussion of your health history and
              treatment goals should come before deciding whether to proceed.
            </p>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              If you are searching for “cupping therapy near me” in Multan, contact the clinic to
              check current availability rather than travelling without confirmation. The team can
              explain the proposed method, who would perform it and the precautions relevant to you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground hover:bg-secondary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                <MessageCircle className="h-4 w-4" /> WhatsApp to Check Availability
              </a>
              <a href={PHONE_TEL} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-muted">
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
            </div>
          </div>
          <aside className="h-fit border-l-4 border-secondary bg-surface p-6 sm:p-7">
            <h2 className="font-heading text-lg font-bold text-foreground">PainFix clinic details</h2>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">Location</p>
                  <p className="mt-1 leading-relaxed text-muted-foreground">{CLINIC_ADDRESS}</p>
                  <a href={MAP_DIRECTIONS_URL} target="_blank" rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-10 items-center font-semibold text-primary underline underline-offset-4">Get directions</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">Clinic hours</p>
                  {OPENING_HOURS.map((hours) => <p key={hours.days} className="mt-1 text-muted-foreground">{hours.days}: {hours.time}</p>)}
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Hijama appointments and practitioner availability must be confirmed separately.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">Before you book</p>
            <h2 className="mt-3 font-heading text-2xl font-bold text-foreground sm:text-3xl">What to expect from the appointment process</h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(([title, description]) => (
              <Reveal key={title} anim="up">
                <div className="h-full border-t-2 border-primary bg-card p-6">
                  <h3 className="font-heading font-bold text-foreground">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <Reveal anim="left">
            <div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-6 w-6 text-secondary" />
                <h2 className="font-heading text-2xl font-bold text-foreground">Hygiene and infection-control questions</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                PainFix's published service information lists single-use sterile cupping sets,
                medical-grade antiseptics and disposable protective supplies. Wet cupping also
                breaks the skin. Before treatment, ask the team to explain:
              </p>
              <ul className="mt-5 space-y-3">
                {hygiene.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />{item}</li>)}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Do not proceed with wet cupping if the practitioner cannot clearly explain sterile
                technique, sharps disposal and blood-contaminated waste handling.
              </p>
            </div>
          </Reveal>
          <Reveal anim="right">
            <div>
              <div className="flex items-center gap-3">
                <ShieldAlert className="h-6 w-6 text-primary" />
                <h2 className="font-heading text-2xl font-bold text-foreground">Who needs extra screening?</h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Wet cupping involves superficial skin incisions and blood removal. Tell the clinic
                about your medical history before booking. Wet cupping may be unsuitable or require
                medical clearance for people with:
              </p>
              <ul className="mt-5 space-y-3">
                {precautions.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground"><ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-primary" />{item}</li>)}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Never stop prescribed medicines to undergo cupping. The clinician should explain
                when treatment is declined or deferred and when medical advice is needed.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <Stethoscope className="h-6 w-6 text-primary" />
              <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">Practitioner qualifications and supervision</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A physiotherapy qualification and specific training in wet cupping are not the same
              credential. Ask which practitioner will perform your session and request confirmation
              of their relevant Hijama/cupping training before booking.
            </p>
          </div>
          {clinicians.length > 0 ? (
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {clinicians.map((clinician) => {
                const relevantTraining = [
                  ...clinician.profile.qualifications,
                  ...(clinician.profile.training ?? []).filter((item) => /hijama|cupping/i.test(item)),
                  ...clinician.profile.expertise.filter((item) => /hijama|cupping/i.test(item)),
                ];
                return <article key={clinician.slug} className="border border-border bg-card p-6">
                  <h3 className="font-heading text-lg font-bold text-foreground">{clinician.fullName}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{clinician.role}</p>
                  <ul className="mt-4 space-y-2">{relevantTraining.map((item) => <li key={item} className="text-sm text-foreground">{item}</li>)}</ul>
                </article>;
              })}
            </div>
          ) : (
            <p className="mt-6 max-w-3xl border-l-4 border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground">
              No currently published clinician profile explicitly lists Hijama or cupping training.
              Contact PainFix to confirm the assigned practitioner's name and relevant training
              before arranging a wet-cupping appointment. We do not imply that every physiotherapist
              at the clinic performs this procedure.
            </p>
          )}
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">Hijama price and appointment availability in Multan</h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            The current Hijama-specific price is confirmed directly by the clinic and is not
            published here. Ask for the total fee, what the session includes and the practitioner
            assigned before confirming. The standard in-clinic physiotherapy fee is not a confirmed
            Hijama treatment price.
          </p>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            <CalendarCheck className="h-4 w-4" /> Ask for Current Price and Availability
          </a>
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">Frequently asked questions about Hijama in Multan</h2>
          <div className="mt-8"><FaqAccordion faqs={FAQS} /></div>
          <div className="mt-8 border-t border-border pt-6">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Want to understand the treatment itself before deciding? Read our guide to{" "}
              <Link to="/blog/$slug" params={{ slug: "what-is-hijama-cupping-therapy" }} className="font-semibold text-primary underline underline-offset-4">
                what Hijama is, how wet and dry cupping differ, possible uses and safety
              </Link>.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              For the broader service overview, see{" "}
              <Link to="/services/$slug" params={{ slug: "hijama-cupping-therapy" }} className="font-semibold text-primary underline underline-offset-4">
                Hijama and cupping therapy at PainFix
              </Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="border-l-4 border-secondary bg-[#032E61] p-7 text-white sm:p-9">
            <h2 className="font-heading text-2xl font-bold text-white">Ask about Hijama appointments at PainFix, Multan</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              Confirm availability, practitioner training, suitability, hygiene precautions and
              the current fee before travelling to the clinic.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#032E61] hover:bg-white/90"><MessageCircle className="h-4 w-4" /> WhatsApp PainFix</a>
              <a href={PHONE_TEL} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"><Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}</a>
              <Link to="/book-appointment" search={{ service: "clinic" }} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">Clinic appointment details <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
