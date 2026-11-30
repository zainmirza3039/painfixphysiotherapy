import { ArrowUpRight, Clock3, Home, MapPin, Phone } from "lucide-react";

const carePathways = [
  {
    title: "Back pain, neck pain and sciatica",
    description:
      "Assessment and rehabilitation for spinal pain, stiffness and symptoms travelling into an arm or leg.",
    links: [
      { label: "Back pain", to: "/conditions/back-pain" },
      { label: "Sciatica", to: "/conditions/sciatica" },
    ],
  },
  {
    title: "Knee, shoulder and joint conditions",
    description:
      "Care for joint pain, restricted movement, arthritis-related symptoms and shoulder stiffness.",
    links: [
      { label: "Knee pain", to: "/conditions/knee-pain" },
      { label: "Shoulder pain", to: "/conditions/shoulder-pain" },
    ],
  },
  {
    title: "Sports injuries",
    description:
      "Progressive rehabilitation after common sports injuries, sprains and activity-related strains.",
    links: [
      { label: "Sports injury rehabilitation", to: "/conditions/sports-injuries" },
    ],
  },
  {
    title: "Stroke and neurological rehabilitation",
    description:
      "Functional rehabilitation focused on mobility, balance, walking and everyday activities after stroke.",
    links: [
      { label: "Stroke rehabilitation", to: "/conditions/stroke-rehabilitation" },
    ],
  },
  {
    title: "Post-surgical and fracture rehabilitation",
    description:
      "A staged return to movement and function, guided by the procedure, healing stage and medical precautions.",
    links: [
      {
        label: "Post-surgical rehabilitation",
        to: "/conditions/post-surgical-rehabilitation",
      },
    ],
  },
  {
    title: "Home physiotherapy in Multan",
    description:
      "Request an assessment at home when travelling to the clinic is difficult. Visits depend on your address and appointment availability.",
    links: [{ label: "Home visit service", to: "/home-visit" }],
  },
] as const;

export function CityServices() {
  return (
    <section
      id="city-services"
      aria-labelledby="city-services-heading"
      className="home-section scroll-mt-24 bg-primary text-primary-foreground"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div>
            <p className="home-eyebrow home-eyebrow--light">
              <span aria-hidden="true" /> PainFix in Shalimar Colony
            </p>
            <h2
              id="city-services-heading"
              className="mt-4 font-heading text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Physiotherapy Clinic in Multan
            </h2>
            <p className="mt-4 text-sm leading-7 text-primary-foreground/80 sm:text-base">
              PainFix Physiotherapy Clinic provides assessment-led physiotherapy and rehabilitation
              in Shalimar Colony, Multan. Care is led by Dr. Zain Ul Abideen PT, Founder &amp; Head
              Physiotherapist, with a DPT-qualified clinical team. Your plan is based on your
              history, examination findings, functional goals and response to treatment.
            </p>

            <div className="mt-6 space-y-3 border-y border-white/20 py-5 text-sm text-primary-foreground/85">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <span>
                  Usman Raja Market, near Khair Ul Maarif School, Shalimar Colony, Multan, Punjab,
                  Pakistan.
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <span>Monday–Saturday, 11:00 AM–4:00 PM. Sunday by appointment.</span>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <a
                  href="tel:+923143039582"
                  className="underline decoration-white/40 underline-offset-4 hover:text-white"
                >
                  0314-3039582
                </a>
              </p>
            </div>

            <p
              lang="ur"
              dir="rtl"
              className="mt-6 text-right text-sm leading-8 text-primary-foreground/85"
            >
              پین فکس فزیوتھراپی کلینک شالیمار کالونی، ملتان میں واقع ہے۔ یہاں کمر اور گردن کے درد،
              عرق النساء، گھٹنوں اور جوڑوں کے مسائل، کھیلوں کی چوٹوں، فالج کے بعد بحالی اور آپریشن
              کے بعد فزیوتھراپی کے لیے معائنہ اور علاج فراہم کیا جاتا ہے۔ گھر پر فزیوتھراپی کی سہولت
              بھی دستیاب ہے، علاقے اور اپائنٹمنٹ کی دستیابی کے مطابق۔
            </p>
            <p className="mt-2 text-xs leading-6 text-primary-foreground/60">
              ملتان میں فزیوتھراپی اور بحالی کے لیے اپائنٹمنٹ حاصل کرنے کے لیے رابطہ کریں۔
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="/book-appointment?city=multan&service=clinic"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                Book clinic visit <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/book-appointment?city=multan&service=home_visit"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-white/35 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-secondary hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Home className="h-4 w-4" aria-hidden="true" /> Request home visit
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl font-semibold text-white sm:text-2xl">
              Clinic and home physiotherapy
            </h3>
            <p className="mt-2 text-sm font-semibold text-[#00A859]">
              Physiotherapy and rehabilitation services in Multan
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-primary-foreground/70">
              Explore the conditions and recovery needs assessed by the PainFix team. The right
              treatment depends on your clinical assessment; not every technique is suitable for
              every patient.
            </p>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {carePathways.map((pathway) => (
                <li key={pathway.title} className="border-t border-white/20 py-5">
                  <h4 className="text-base font-semibold text-white">{pathway.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-primary-foreground/70">
                    {pathway.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                    {pathway.links.map((item) => (
                      <a
                        key={item.to}
                        href={item.to}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-white underline decoration-secondary underline-offset-4 transition-colors hover:text-secondary"
                      >
                        {item.label}{" "}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
