import { ClipboardList, MessagesSquare, MoveRight } from "lucide-react";
import { Reveal } from "./Reveal";

const principles = [
  {
    number: "01",
    icon: ClipboardList,
    title: "We assess your movement and goals",
    description:
      "We review your history, symptoms, movement, strength and relevant functional limitations to understand the problem in context.",
  },
  {
    number: "02",
    icon: MessagesSquare,
    title: "We explain the findings and plan",
    description:
      "We discuss the assessment, agree meaningful goals and select suitable treatment options with you.",
  },
  {
    number: "03",
    icon: MoveRight,
    title: "We treat, progress and reassess",
    description:
      "Care may combine appropriate hands-on treatment, progressive exercise and movement advice. We review your response and adjust the plan as needed.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="home-section home-section--navy home-trust-section home-trust-section--process">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="home-eyebrow home-eyebrow--light">
              <span aria-hidden="true" /> How care works
            </p>
            <h2 className="home-section-title home-section-title--light mt-4">
              Assessment first. A plan built around you.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75">
              Your assessment guides the treatment plan. We explain the clinical reasoning, agree
              practical goals and review progress rather than relying on a one-size-fits-all
              routine.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-7 text-white/75">
              Comparing the best physiotherapy options in Multan? Look for an individual
              assessment, a clear explanation of suitable treatment choices and regular progress
              reviews. Explore physiotherapy options in Multan at PainFix and see how our
              assessment-led approach works before requesting an appointment.
            </p>
          </div>
          <ol className="home-principles">
            {principles.map(({ number, icon: Icon, title, description }, index) => (
              <Reveal key={number} anim="up" delay={index * 70} as="li" className="home-principle">
                <span className="home-principle__number">{number}</span>
                <span className="home-principle__icon">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">{description}</p>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
