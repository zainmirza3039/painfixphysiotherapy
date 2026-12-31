import { useState, type FormEvent } from "react";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/i18n/LanguageProvider";
import { GoogleReviewButton } from "./GoogleReviewButton";

export function ContactForm() {
  const { t } = useI18n();
  const c = t.contact;
  const [values, setValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [botField, setBotField] = useState(""); // honeypot — real users leave this empty
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // Silently drop bot submissions that fill the hidden honeypot field.
    if (botField) return;
    if (!values.name.trim() || !values.phone.trim() || !values.message.trim()) {
      toast.error(c.required);
      return;
    }
    if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      toast.error(c.error);
      return;
    }
    setSubmitting(true);
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.from("contact_submissions").insert({
        name: values.name.trim(),
        email: values.email.trim() || null,
        phone: values.phone.trim() || null,
        message: values.message.trim(),
      });
      if (error) throw error;
      const analyticsWindow = window as Window & {
        gtag?: (command: string, eventName: string, params: Record<string, string>) => void;
      };
      analyticsWindow.gtag?.("event", "generate_lead", {
        lead_method: "contact_form",
        lead_type: "website_contact",
        page_path: window.location.pathname,
        transport_type: "beacon",
      });
      toast.success(c.success);
      setValues({ name: "", email: "", phone: "", message: "" });
      setSubmitted(true);
    } catch (err) {
      console.error("Contact submission failed:", err);
      toast.error(c.error);
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "min-h-12 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";
  const labelCls = "mb-1.5 block text-sm font-semibold text-foreground";

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center rounded-2xl border border-border bg-surface p-8 text-center"
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-secondary/12 text-secondary">
          <CheckCircle2 className="h-7 w-7" />
        </span>
        <h4 className="mt-4 font-heading text-lg font-bold text-foreground">Thank you!</h4>
        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
          Your message has been received. Our team will get back to you shortly. If we've helped
          you, we'd love a quick review of your experience.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <GoogleReviewButton variant="solid" />
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} aria-busy={submitting} className="grid gap-4">
      <fieldset disabled={submitting} className="contents">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls} htmlFor="c-name">
              {c.name} *
            </label>
            <input
              id="c-name"
              name="name"
              autoComplete="name"
              className={inputCls}
              value={values.name}
              onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="c-phone">
              {c.phoneField} *
            </label>
            <input
              id="c-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className={inputCls}
              value={values.phone}
              onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
              required
            />
          </div>
        </div>
        <div>
          <label className={labelCls} htmlFor="c-email">
            {c.email}
          </label>
          <input
            id="c-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            className={inputCls}
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="c-message">
            {c.message} *
          </label>
          <textarea
            id="c-message"
            name="message"
            rows={4}
            className={inputCls}
            value={values.message}
            onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
            required
          />
        </div>
        {/* Honeypot: visually hidden, ignored by humans, filled by bots */}
        <div
          aria-hidden
          className="absolute left-[-9999px] top-[-9999px] h-0 w-0 overflow-hidden"
          tabIndex={-1}
        >
          <label htmlFor="c-website">Website</label>
          <input
            id="c-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
          />
        </div>
        {submitting && (
          <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
            Sending your message securely…
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="ripple inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-card transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> {t.actions.sending}
            </>
          ) : (
            <>
              <Send className="h-4 w-4" /> {t.actions.sendMessage}
            </>
          )}
        </button>
      </fieldset>
    </form>
  );
}
