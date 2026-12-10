import { useMemo, useState } from "react";
import { CityBookingForm } from "./CityBookingForm";
import type { BookingCity, BookingService } from "@/lib/city-booking";

const CONDITIONS = [
  "Sciatica",
  "Lower back pain",
  "Neck pain",
  "Knee pain",
  "Shoulder pain",
  "Slip disc",
  "Sports injury",
  "Stroke rehabilitation",
  "Post-surgery rehabilitation",
  "Other",
];

const controlClass =
  "min-h-12 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export function ConditionFirstBookingWizard({
  initialCity,
  initialService,
  whatsappUrl,
}: {
  initialCity?: BookingCity;
  initialService?: BookingService;
  whatsappUrl?: string;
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

  if (started) {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="font-semibold text-foreground">Step 3 of 5 · Appointment details</span>
          <button
            type="button"
            onClick={() => setStarted(false)}
            className="font-semibold text-primary underline underline-offset-4"
          >
            Edit health details
          </button>
        </div>
        <div className="rounded-xl border border-border bg-muted/40 p-4">
          <p className="text-sm font-semibold">{condition}</p>
          <p className="mt-1 whitespace-pre-line text-sm text-muted-foreground">{summary}</p>
        </div>
        <CityBookingForm
          key={`${condition}-${initialCity ?? ""}-${initialService ?? ""}`}
          initialCity={initialCity}
          initialService={initialService}
          initialCondition={condition}
          intakeSummary={summary}
          whatsappUrl={whatsappUrl}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-foreground">
          Step {condition ? "2" : "1"} of 5 · Patient information
        </span>
        <span className="text-muted-foreground">{condition ? "40%" : "20%"} complete</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: condition ? "40%" : "20%" }}
        />
      </div>

      {!condition ? (
        <fieldset className="space-y-3">
          <legend className="font-heading text-xl font-semibold">
            What would you like help with?
          </legend>
          <p className="text-sm text-muted-foreground">
            Choose the main reason for your physiotherapy enquiry.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {CONDITIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCondition(item)}
                className="min-h-12 rounded-xl border border-border bg-card px-4 py-3 text-left text-sm font-medium transition-colors hover:border-primary hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {item}
              </button>
            ))}
          </div>
        </fieldset>
      ) : (
        <div className="space-y-5">
          <div>
            <h3 className="font-heading text-xl font-semibold">
              A few details about {condition.toLowerCase()}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              These answers help the clinical team understand your enquiry. They do not provide a
              diagnosis.
            </p>
          </div>
          <div>
            <label htmlFor="intake-duration" className="mb-1.5 block text-sm font-semibold">
              How long have you had this problem?
            </label>
            <select
              id="intake-duration"
              className={controlClass}
              value={duration}
              onChange={(event) => setDuration(event.target.value)}
            >
              <option value="">Select duration (optional)</option>
              <option>Less than 1 week</option>
              <option>1–4 weeks</option>
              <option>1–3 months</option>
              <option>More than 3 months</option>
              <option>It comes and goes</option>
            </select>
          </div>
          {isSciatica && (
            <>
              <div>
                <label htmlFor="intake-area" className="mb-1.5 block text-sm font-semibold">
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
              <div>
                <span className="mb-2 block text-sm font-semibold">
                  Do you have tingling or numbness in the leg?
                </span>
                <div className="flex flex-wrap gap-4 text-sm">
                  {["Yes", "No", "Not sure"].map((v) => (
                    <label key={v} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="intake-numbness"
                        value={v}
                        checked={numbness === v}
                        onChange={() => setNumbness(v)}
                      />
                      {v}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <span className="mb-2 block text-sm font-semibold">
                  Any new or worsening leg weakness?
                </span>
                <div className="flex flex-wrap gap-4 text-sm">
                  {["Yes", "No", "Not sure"].map((v) => (
                    <label key={v} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="intake-weakness"
                        value={v}
                        checked={weakness === v}
                        onChange={() => setWeakness(v)}
                      />
                      {v}
                    </label>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/5 p-3">
                <label htmlFor="intake-redflag" className="block text-sm font-semibold">
                  Any new loss of bladder/bowel control or numbness around the groin/saddle area?
                </label>
                <select
                  id="intake-redflag"
                  className={`${controlClass} mt-2`}
                  value={redFlag}
                  onChange={(event) => setRedFlag(event.target.value)}
                >
                  <option value="">Please select</option>
                  <option>Yes</option>
                  <option>No</option>
                </select>
                <p className="mt-2 text-xs text-muted-foreground">
                  If yes, seek emergency medical assessment now rather than waiting for a routine
                  physiotherapy appointment.
                </p>
              </div>
            </>
          )}
          <div>
            <span className="mb-2 block text-sm font-semibold">
              Have you received treatment for this problem before?
            </span>
            <div className="flex flex-wrap gap-4 text-sm">
              {["Yes", "No"].map((v) => (
                <label key={v} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="intake-previous"
                    value={v}
                    checked={previousCare === v}
                    onChange={() => setPreviousCare(v)}
                  />
                  {v}
                </label>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="intake-other" className="mb-1.5 block text-sm font-semibold">
              Anything else you would like us to know? (optional)
            </label>
            <textarea
              id="intake-other"
              rows={3}
              maxLength={500}
              className={controlClass}
              value={otherSymptoms}
              onChange={(event) => setOtherSymptoms(event.target.value)}
              placeholder="Briefly describe your symptoms..."
            />
          </div>
          {needsUrgentAssessment && (
            <p
              role="alert"
              className="rounded-xl border border-destructive/40 bg-destructive/5 p-3 text-sm font-medium text-destructive"
            >
              These symptoms may indicate a serious condition. Please seek emergency medical
              assessment now; do not wait for this booking request.
            </p>
          )}
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        {condition && (
          <button
            type="button"
            onClick={() => setCondition("")}
            className="min-h-11 rounded-xl border border-border px-5 text-sm font-semibold"
          >
            Back
          </button>
        )}
        {condition && (
          <button
            type="button"
            disabled={needsUrgentAssessment || (isSciatica && !redFlag)}
            onClick={() => setStarted(true)}
            className="min-h-11 flex-1 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continue to appointment details
          </button>
        )}
      </div>
    </div>
  );
}
