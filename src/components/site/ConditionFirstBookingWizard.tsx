import { useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bone,
  Brain,
  Check,
  Clock3,
  Dumbbell,
  Footprints,
  HeartPulse,
  Info,
  ShieldAlert,
  Stethoscope,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CityBookingForm } from "./CityBookingForm";
import type { BookingService } from "@/lib/city-booking";

const CONDITIONS = [
  { name: "Sciatica", detail: "Back pain travelling into the leg", icon: Footprints },
  { name: "Lower back pain", detail: "Lumbar pain and stiffness", icon: Activity },
  { name: "Neck pain", detail: "Neck pain, tightness or headaches", icon: Stethoscope },
  { name: "Knee pain", detail: "Knee pain, mobility or stairs", icon: Bone },
  { name: "Shoulder pain", detail: "Shoulder pain or restricted movement", icon: HeartPulse },
  { name: "Slip disc", detail: "Disc-related back or leg symptoms", icon: Activity },
  { name: "Sports injury", detail: "Injury, return to sport or performance", icon: Dumbbell },
  { name: "Stroke rehabilitation", detail: "Movement, balance and daily function", icon: Brain },
  { name: "Post-surgery rehabilitation", detail: "Recovery after an operation", icon: Stethoscope },
  { name: "Other", detail: "Something not listed here", icon: Info },
] satisfies { name: string; detail: string; icon: LucideIcon }[];

const controlClass =
  "min-h-12 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

function ChoiceGroup({
  label,
  name,
  value,
  options,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="space-y-2.5">
      <legend className="text-sm font-semibold text-foreground">{label}</legend>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {options.map((option) => {
          const selected = value === option;
          return (
            <label key={option} className="cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name={name}
                value={option}
                checked={selected}
                onChange={() => onChange(option)}
              />
              <span className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:border-primary/50 hover:text-foreground peer-checked:border-primary peer-checked:bg-primary/10 peer-checked:text-primary peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-primary">
                {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                {option}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function StepProgress({ step }: { step: 1 | 2 | 3 }) {
  const steps = [
    { number: 1, label: "Your concern" },
    { number: 2, label: "Health details" },
    { number: 3, label: "Appointment" },
  ] as const;

  return (
    <div className="mb-7">
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-foreground">
          Step {step} <span className="font-normal text-muted-foreground">of 3</span>
        </p>
        <p className="text-xs font-medium text-muted-foreground">
          {step === 1
            ? "Let's get started"
            : step === 2
              ? "A little more about you"
              : "Almost there"}
        </p>
      </div>
      <div className="mb-4 flex gap-1.5" aria-hidden="true">
        {steps.map((item) => (
          <span
            key={item.number}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${item.number <= step ? "bg-secondary" : "bg-muted"}`}
          />
        ))}
      </div>
      <ol className="grid grid-cols-3 gap-2">
        {steps.map((item) => {
          const complete = item.number < step;
          const active = item.number === step;
          return (
            <li key={item.number} className="flex min-w-0 items-center gap-2">
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${complete ? "bg-secondary text-secondary-foreground" : active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
              >
                {complete ? <Check className="h-3.5 w-3.5" /> : item.number}
              </span>
              <span
                className={`truncate text-[11px] font-medium sm:text-xs ${active ? "text-foreground" : "text-muted-foreground"}`}
              >
                {item.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function ConditionFirstBookingWizard({
  initialService,
}: {
  initialService?: BookingService;
}) {
  const [condition, setCondition] = useState("");
  const [duration, setDuration] = useState("");
  const [symptomArea, setSymptomArea] = useState("");
  const [numbness, setNumbness] = useState("");
  const [weakness, setWeakness] = useState("");
  const [redFlag, setRedFlag] = useState("");
  const [otherSymptoms, setOtherSymptoms] = useState("");
  const [previousCare, setPreviousCare] = useState("");
  const [started, setStarted] = useState(false);

  const isSciatica = condition === "Sciatica";
  const needsUrgentAssessment = isSciatica && redFlag === "Yes";
  const summary = useMemo(() => {
    const answers = [
      `Condition selected: ${condition}`,
      duration ? `Duration: ${duration}` : "",
      isSciatica ? (symptomArea ? `Pain travels to: ${symptomArea}` : "") : "",
      isSciatica ? (numbness ? `Tingling or numbness: ${numbness}` : "") : "",
      isSciatica ? (weakness ? `Leg weakness: ${weakness}` : "") : "",
      isSciatica
        ? redFlag
          ? `New bladder/bowel changes or saddle-area numbness: ${redFlag}`
          : ""
        : "",
      previousCare ? `Previous treatment: ${previousCare}` : "",
      otherSymptoms.trim() ? `Additional symptoms: ${otherSymptoms.trim()}` : "",
    ].filter(Boolean);
    return answers.join("\n");
  }, [
    condition,
    duration,
    symptomArea,
    numbness,
    weakness,
    redFlag,
    previousCare,
    otherSymptoms,
    isSciatica,
  ]);

  const step = started ? 3 : condition ? 2 : 1;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_18px_55px_-32px_rgba(3,46,97,0.35)]">
      <div className="h-1 w-full bg-gradient-to-r from-primary via-primary to-secondary" />
      <div className="p-4 sm:p-7 lg:p-8">
        <div className="mb-6 flex items-start gap-3 sm:mb-7">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Stethoscope className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-secondary">
              PainFix · Patient intake
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Let's plan your care
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              A few quick steps help our physiotherapy team understand what you need.
            </p>
          </div>
          <div className="hidden items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground sm:flex">
            <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
            About 2 minutes
          </div>
        </div>

        <StepProgress step={step} />

        {started ? (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground">
                  Appointment details
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Choose how you would like to receive care.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStarted(false)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Edit health details
              </button>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-primary/15 bg-primary/[0.04] p-4">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Check className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{condition}</p>
                <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-muted-foreground">
                  {summary}
                </p>
              </div>
            </div>
            <CityBookingForm
              key={`${condition}-${initialService ?? ""}`}
              initialService={initialService}
              initialCondition={condition}
              intakeSummary={summary}
            />
          </div>
        ) : !condition ? (
          <fieldset className="space-y-4">
            <div>
              <legend className="font-heading text-lg font-bold text-foreground sm:text-xl">
                What would you like help with?
              </legend>
              <p className="mt-1 text-sm text-muted-foreground">
                Select the main concern. You can share more details in the next step.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CONDITIONS.map(({ name, detail, icon: Icon }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setCondition(name)}
                  className="group flex min-h-[76px] items-center gap-3 rounded-xl border border-border bg-background p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-primary/[0.035] hover:shadow-[0_8px_22px_-16px_rgba(3,46,97,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 motion-reduce:transform-none motion-reduce:transition-none sm:p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-primary transition-colors group-hover:bg-primary/10">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-foreground">{name}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                      {detail}
                    </span>
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
            <p className="flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
              <ShieldAlert className="h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
              Not sure? Choose “Other”. Our team can help clarify your concern.
            </p>
          </fieldset>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-foreground sm:text-xl">
                  A few details about {condition.toLowerCase()}
                </h3>
                <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  These answers help the clinical team understand your enquiry. They do not provide
                  a diagnosis.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCondition("")}
                className="inline-flex min-h-9 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-primary hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Change concern
              </button>
            </div>

            <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
              <label
                htmlFor="intake-duration"
                className="mb-2.5 block text-sm font-semibold text-foreground"
              >
                How long have you had this problem?
                <span className="ml-2 text-xs font-normal text-muted-foreground">Optional</span>
              </label>
              <select
                id="intake-duration"
                className={controlClass}
                value={duration}
                onChange={(event) => setDuration(event.target.value)}
              >
                <option value="">Select duration</option>
                <option>Less than 1 week</option>
                <option>1–4 weeks</option>
                <option>1–3 months</option>
                <option>More than 3 months</option>
                <option>It comes and goes</option>
              </select>
            </div>

            {isSciatica && (
              <div className="space-y-5 rounded-xl border border-border bg-background p-4 sm:p-5">
                <div>
                  <p className="text-sm font-bold text-foreground">
                    A little more about your symptoms
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    These questions help identify symptoms that may need urgent assessment.
                  </p>
                </div>
                <div>
                  <label
                    htmlFor="intake-area"
                    className="mb-2.5 block text-sm font-semibold text-foreground"
                  >
                    Where does the pain travel?
                  </label>
                  <select
                    id="intake-area"
                    className={controlClass}
                    value={symptomArea}
                    onChange={(event) => setSymptomArea(event.target.value)}
                  >
                    <option value="">Select area (optional)</option>
                    <option>Buttock only</option>
                    <option>Thigh</option>
                    <option>Below the knee / calf</option>
                    <option>Foot or toes</option>
                    <option>It does not travel into my leg</option>
                    <option>Not sure</option>
                  </select>
                </div>
                <ChoiceGroup
                  label="Do you have tingling or numbness in the leg?"
                  name="intake-numbness"
                  value={numbness}
                  options={["Yes", "No", "Not sure"]}
                  onChange={setNumbness}
                />
                <ChoiceGroup
                  label="Any new or worsening leg weakness?"
                  name="intake-weakness"
                  value={weakness}
                  options={["Yes", "No", "Not sure"]}
                  onChange={setWeakness}
                />
                <div className="rounded-xl border border-amber-500/35 bg-amber-500/[0.055] p-4">
                  <div className="flex items-start gap-2.5">
                    <ShieldAlert
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <label
                        htmlFor="intake-redflag"
                        className="block text-sm font-semibold leading-relaxed text-foreground"
                      >
                        Any new loss of bladder/bowel control or numbness around the groin/saddle
                        area?
                      </label>
                      <select
                        id="intake-redflag"
                        className={`${controlClass} mt-3`}
                        value={redFlag}
                        onChange={(event) => setRedFlag(event.target.value)}
                      >
                        <option value="">Please select</option>
                        <option>Yes</option>
                        <option>No</option>
                      </select>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        If yes, seek emergency medical assessment now rather than waiting for a
                        routine physiotherapy appointment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
              <ChoiceGroup
                label="Have you received treatment for this problem before?"
                name="intake-previous"
                value={previousCare}
                options={["Yes", "No"]}
                onChange={setPreviousCare}
              />
            </div>
            <div className="rounded-xl border border-border bg-background p-4 sm:p-5">
              <label
                htmlFor="intake-other"
                className="mb-2 block text-sm font-semibold text-foreground"
              >
                Anything else you would like us to know?
                <span className="ml-2 text-xs font-normal text-muted-foreground">Optional</span>
              </label>
              <textarea
                id="intake-other"
                rows={3}
                maxLength={500}
                className={`${controlClass} resize-y`}
                value={otherSymptoms}
                onChange={(event) => setOtherSymptoms(event.target.value)}
                placeholder="Briefly describe your symptoms..."
              />
            </div>
            {needsUrgentAssessment && (
              <p
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm font-medium leading-relaxed text-destructive"
              >
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                These symptoms may indicate a serious condition. Please seek emergency medical
                assessment now; do not wait for this booking request.
              </p>
            )}
          </div>
        )}

        {!started && (
          <div className="mt-7 flex flex-col-reverse gap-2 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            {condition ? (
              <button
                type="button"
                onClick={() => setCondition("")}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </button>
            ) : (
              <p className="text-xs text-muted-foreground">
                Your details are used only to handle this enquiry.
              </p>
            )}
            {condition && (
              <button
                type="button"
                disabled={needsUrgentAssessment || (isSciatica && !redFlag)}
                onClick={() => setStarted(true)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-md shadow-primary/15 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none sm:min-w-56"
              >
                Continue to appointment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
