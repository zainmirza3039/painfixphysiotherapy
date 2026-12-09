import { useState, type FormEvent } from "react";
import { Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { WHATSAPP_URL } from "./constants";
import { bookingWhatsAppUrl } from "@/lib/city-booking";
import { trackBookingRequestHandoff } from "@/lib/analytics";
import { useI18n } from "@/i18n/LanguageProvider";
import {
  createHomeVisitSubmissionGate,
  getLocalDateInputValue,
  HOME_VISIT_FIELD_LIMITS,
  submitHomeVisitRequest,
  validateHomeVisitForm,
  type HomeVisitFormValues,
  type HomeVisitValidationError,
} from "@/lib/home-visit-form";

const createInitialValues = (condition = "", intakeSummary = ""): HomeVisitFormValues => ({
  full_name: "",
  phone: "",
  address: "",
  medical_condition: condition,
  preferred_date: "",
  preferred_time: "",
  notes: intakeSummary,
});

export function HomeVisitForm({
  initialCondition = "",
  intakeSummary = "",
}: {
  initialCondition?: string;
  intakeSummary?: string;
}) {
  const { t } = useI18n();
  const f = t.homeVisit.form;
  const [values, setValues] = useState<HomeVisitFormValues>(() =>
    createInitialValues(initialCondition, intakeSummary),
  );
  const [company, setCompany] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submissionGate] = useState(() => createHomeVisitSubmissionGate());
  const today = getLocalDateInputValue();

  const set = (key: keyof HomeVisitFormValues, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  const validationMessages: Record<HomeVisitValidationError, string> = {
    required: f.required,
    phone: f.phoneInvalid,
    date: f.dateInvalid,
    length: f.fieldTooLong,
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (company || submissionGate.isPending) return;

    const validationError = validateHomeVisitForm(values, today);
    if (validationError) {
      toast.error(validationMessages[validationError]);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitHomeVisitRequest(
        values,
        today,
        {
          insertRequest: async (payload) => {
            const { supabase } = await import("@/integrations/supabase/client");
            const { error } = await supabase.from("home_visit_requests").insert(payload);
            if (error) throw error;
          },
        },
        submissionGate,
      );

      if (result.status === "duplicate") return;
      if (result.status === "invalid") {
        toast.error(validationMessages[result.reason]);
        return;
      }
      if (result.status === "error") {
        console.error("Home visit request could not be saved:", result.error);
        trackBookingRequestHandoff("multan", "home_visit");
        window.location.assign(bookingWhatsAppUrl("multan", values, WHATSAPP_URL, "home_visit"));
        return;
      }

      const analyticsWindow = window as Window & {
        gtag?: (command: string, eventName: string, params: Record<string, string>) => void;
      };
      analyticsWindow.gtag?.("event", "generate_lead", {
        lead_method: "home_visit_form",
        lead_type: "home_visit",
        page_path: window.location.pathname,
        transport_type: "beacon",
      });
      trackBookingRequestHandoff("multan", "home_visit");
      window.location.assign(bookingWhatsAppUrl("multan", values, WHATSAPP_URL, "home_visit"));
    } catch (error) {
      console.error("Home visit request could not be saved:", error);
      trackBookingRequestHandoff("multan", "home_visit");
      window.location.assign(bookingWhatsAppUrl("multan", values, WHATSAPP_URL, "home_visit"));
    } finally {
      setSubmitting(false);
    }
  };

  const inputClassName =
    "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";
  const labelClassName = "mb-1.5 block text-sm font-semibold text-foreground";

  return (
    <form onSubmit={onSubmit} aria-busy={submitting} className="grid gap-4 sm:grid-cols-2">
      <fieldset disabled={submitting} className="contents">
        <div className="order-first sm:col-span-2">
          <h3 className="font-heading text-lg font-semibold text-foreground">Choose your preferred appointment time</h3>
          <p className="mt-1 text-sm text-muted-foreground">Select a date and time first. The clinic team will confirm availability.</p>
        </div>
        <div>
          <label className={labelClassName} htmlFor="full_name">
            {f.fullName} *
          </label>
          <input
            id="full_name"
            name="full_name"
            autoComplete="name"
            maxLength={HOME_VISIT_FIELD_LIMITS.full_name}
            className={inputClassName}
            value={values.full_name}
            onChange={(event) => set("full_name", event.target.value)}
            required
          />
        </div>
        <div>
          <label className={labelClassName} htmlFor="phone">
            {f.phone} *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={HOME_VISIT_FIELD_LIMITS.phone}
            className={inputClassName}
            value={values.phone}
            onChange={(event) => set("phone", event.target.value)}
            required
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClassName} htmlFor="address">
            {f.address} *
          </label>
          <input
            id="address"
            name="address"
            autoComplete="address-line1"
            maxLength={HOME_VISIT_FIELD_LIMITS.address}
            placeholder={f.addressHint}
            className={inputClassName}
            value={values.address}
            onChange={(event) => set("address", event.target.value)}
            required
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClassName} htmlFor="medical_condition">
            {f.condition} *
          </label>
          <input
            id="medical_condition"
            name="medical_condition"
            maxLength={HOME_VISIT_FIELD_LIMITS.medical_condition}
            className={inputClassName}
            value={values.medical_condition}
            onChange={(event) => set("medical_condition", event.target.value)}
            required
          />
        </div>

        <div className="order-first">
          <label className={labelClassName} htmlFor="preferred_date">
            {f.date} *
          </label>
          <input
            id="preferred_date"
            name="preferred_date"
            type="date"
            min={today}
            className={inputClassName}
            value={values.preferred_date}
            onChange={(event) => set("preferred_date", event.target.value)}
            required
          />
        </div>
        <div className="order-first">
          <label className={labelClassName} htmlFor="preferred_time">
            {f.time} *
          </label>
          <input
            id="preferred_time"
            name="preferred_time"
            type="time"
            className={inputClassName}
            value={values.preferred_time}
            onChange={(event) => set("preferred_time", event.target.value)}
            required
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelClassName} htmlFor="notes">
            {f.notes}
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            maxLength={HOME_VISIT_FIELD_LIMITS.notes}
            className={inputClassName}
            value={values.notes}
            onChange={(event) => set("notes", event.target.value)}
          />
        </div>

        <div
          aria-hidden="true"
          className="absolute left-[-9999px] top-[-9999px] h-0 w-0 overflow-hidden"
        >
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(event) => setCompany(event.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          {submitting && (
            <p className="mb-3 text-sm text-muted-foreground" role="status" aria-live="polite">
              Sending your request securely…
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="ripple inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span className="ml-2">{t.actions.submitting}</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span className="ml-2">{t.actions.submit}</span>
              </>
            )}
          </button>
        </div>
      </fieldset>
    </form>
  );
}
