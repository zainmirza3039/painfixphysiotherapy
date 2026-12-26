import { Link } from "@tanstack/react-router";
import { Activity, ArrowUpRight, Brain, Dumbbell, Hand, Home, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { serviceMap } from "@/data/services";

const TREATMENT_IMAGES: Record<string, string> = {
  "Manual Therapy":
    "https://images.pexels.com/photos/20860597/pexels-photo-20860597.jpeg?auto=compress&cs=tinysrgb&w=720",
  "Exercise Therapy":
    "https://images.pexels.com/photos/20860594/pexels-photo-20860594.jpeg?auto=compress&cs=tinysrgb&w=720",
  Electrotherapy:
    "https://images.pexels.com/photos/30483049/pexels-photo-30483049.jpeg?auto=compress&cs=tinysrgb&w=720",
  "Sports Rehabilitation":
    "https://images.pexels.com/photos/6076134/pexels-photo-6076134.jpeg?auto=compress&cs=tinysrgb&w=720",
  "Home Physiotherapy":
    "https://images.pexels.com/photos/20860580/pexels-photo-20860580.jpeg?auto=compress&cs=tinysrgb&w=720",
  "Stroke Rehabilitation":
    "https://images.pexels.com/photos/20860580/pexels-photo-20860580.jpeg?auto=compress&cs=tinysrgb&w=720",
};

type TreatmentService = {
  title: string;
  description: string;
  icon: LucideIcon;
  slug: string;
  action: string;
};

const treatmentServices: TreatmentService[] = [
  {
    title: "Manual Therapy (Hands-on Treatment)",
    description:
      "Joint mobilisation aur soft-tissue techniques, jab assessment ke mutabiq pain ya stiffness mein madadgar hon.",
    icon: Hand,
    slug: "manual-therapy",
    action: "Manual therapy in Multan",
  },
  {
    title: "Exercise Therapy (Rehab Exercises)",
    description:
      "Strength, flexibility, balance aur movement behtar karne ke liye patient-specific exercise programme.",
    icon: Dumbbell,
    slug: "exercise-therapy",
    action: "Exercise therapy in Multan",
  },
  {
    title: "Electrotherapy (TENS, IFT & EMS)",
    description:
      "Selected cases mein pain modulation ya muscle activation ke liye modality-based support, active rehab ke sath.",
    icon: Zap,
    slug: "electrotherapy",
    action: "Electrotherapy in Multan",
  },
  {
    title: "Sports Injury Rehabilitation",
    description:
      "Sprain, muscle strain aur sports injury ke baad strength, control aur sport mein graded return.",
    icon: Activity,
    slug: "sports-rehabilitation",
    action: "Sports physiotherapy in Multan",
  },
  {
    title: "Home Physiotherapy (Ghar Par Physio)",
    description:
      "Jo patients clinic nahi aa sakte, un ke liye ghar par assessment aur individual rehabilitation.",
    icon: Home,
    slug: "home-physiotherapy",
    action: "Home physiotherapy in Multan",
  },
  {
    title: "Stroke Rehab (Falij Rehabilitation)",
    description:
      "Falij ke baad walking, balance, transfers, bazu ke istemal aur daily activities ki task-specific practice.",
    icon: Brain,
    slug: "stroke-rehabilitation",
    action: "Stroke physiotherapy in Multan",
  },
];

const cardClassName =
  "group home-discovery__card flex h-full min-w-0 flex-col overflow-hidden border border-border border-t-[3px] border-t-secondary bg-card transition-colors hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

function TreatmentCardContent({ service }: { service: TreatmentService }) {
  const Icon = service.icon;
  const image = TREATMENT_IMAGES[service.title];
  const imageAlt = `${service.title} physiotherapy session; illustrative photograph.`;

  return (
    <>
      <span className="home-discovery__media block aspect-[16/10] overflow-hidden bg-surface">
        <img
          src={image}
          alt={imageAlt}
          width={640}
          height={480}
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 50vw"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </span>
      <span className="flex flex-1 flex-col p-3 sm:p-5">
        <span className="home-discovery__icon grid h-10 w-10 place-items-center bg-accent text-secondary">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="home-discovery__title mt-3 block font-heading text-sm font-semibold leading-snug text-foreground sm:text-lg">
          {service.title}
        </span>
        <span className="home-discovery__description mt-2 block flex-1 text-xs leading-5 text-muted-foreground sm:text-sm sm:leading-6">
          {service.description}
        </span>
        <span className="home-discovery__action mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors group-hover:text-secondary sm:text-sm">
          {service.action} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </span>
    </>
  );
}

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="home-services-heading"
      className="home-section home-discovery-section home-discovery-section--services scroll-mt-24 bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="home-discovery-section__header mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="home-eyebrow">
              <span aria-hidden="true" /> Physiotherapy treatment options
            </p>
            <h2 id="home-services-heading" className="home-section-title mt-4">
              Physiotherapy Treatments in Multan
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
              If you are comparing the best physiotherapy options in Multan, start with the problem
              you need help with and the clinician’s relevant scope of practice. PainFix offers
              manual therapy, exercise therapy, electrotherapy, sports injury rehabilitation, home
              physiotherapy and stroke rehabilitation. The appropriate approach depends on an
              individual assessment, medical history and functional goals.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex min-h-11 w-fit items-center gap-2 border-b border-secondary pb-1 text-sm font-semibold text-primary transition-colors hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            All treatments <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-3">
          {treatmentServices.map((service) => {
            const isAvailable = Boolean(serviceMap[service.slug]);
            if (!isAvailable) return null;

            return (
              <Link
                key={service.slug}
                to="/services/$slug"
                params={{ slug: service.slug }}
                className={cardClassName}
                aria-label={`Explore ${service.title}`}
              >
                <TreatmentCardContent service={service} />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
