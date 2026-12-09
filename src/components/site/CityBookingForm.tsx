import { useRef, useState, type FormEvent } from "react";
import { HomeVisitForm } from "./HomeVisitForm";
import { WHATSAPP_URL } from "./constants";
import {
  BOOKING_CITIES,
  bookingServices,
  bookingWhatsAppUrl,
  createSingleSubmissionGuard,
  validateBookingDetails,
  type BookingCity,
  type BookingService,
} from "@/lib/city-booking";
import { getLocalDateInputValue, type HomeVisitFormValues } from "@/lib/home-visit-form";
import { trackBookingRequestHandoff } from "@/lib/analytics";

const inputClass =
  "min-h-12 w-full min-w-0 rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
const actionClass =
  "inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2";
export function CityBookingForm({
  initialCity,
  initialService,
  initialCondition,
  intakeSummary,
}: {
  initialCity?: BookingCity;
  initialService?: BookingService;
  initialCondition?: string;
  intakeSummary?: string;
}) {
  const [city, setCity] = useState<BookingCity | "">(initialCity ?? "");
  const [service, setService] = useState<BookingService | "">(initialService ?? "");
  return (
    <div className="space-y-7">
      <fieldset className="space-y-3">
        <legend className="font-heading text-xl font-semibold">3. Choose your city</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {BOOKING_CITIES.map((entry) => (
            <label
              key={entry.value}
              className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border p-4 text-sm font-semibold ${city === entry.value ? "border-secondary bg-accent" : "border-border"}`}
            >
              <input
                type="radio"
                name="booking-city"
                value={entry.value}
                checked={city === entry.value}
                onChange={() => {
                  setCity(entry.value);
                  setService("");
                }}
                className="h-4 w-4 accent-primary"
              />
              {entry.label}
            </label>
          ))}
        </div>
      </fieldset>
      {city && (
        <fieldset className="space-y-3">
          <legend className="font-heading text-xl font-semibold">4. Choose your service</legend>
          <label htmlFor="booking-service" className="sr-only">
            Service
          </label>
          <select
            id="booking-service"
            value={service}
            onChange={(event) => setService(event.target.value as BookingService | "")}
            className={inputClass}
          >
            <option value="">Select a service</option>
            {bookingServices(city).map((entry) => (
              <option key={entry.value} value={entry.value}>
                {entry.label}
              </option>
            ))}
          </select>
          <p className="text-sm leading-6 text-muted-foreground">
            {city === "other"
              ? "We can check online consultation availability for your city. Clinic appointments and home visits are offered in Multan only."
              : "Visit the Multan clinic, request a home visit in Multan, or enquire about online availability."}
          </p>
        </fieldset>
      )}
      {city && service && (
        <section
          key={`${city}-${service}`}
          aria-labelledby="booking-details-heading"
          className="border-t border-border pt-7"
        >
          <h2 id="booking-details-heading" className="font-heading text-xl font-semibold">
            3. Your details and preferences
          </h2>
          <p className="mt-2 mb-5 text-sm leading-6 text-muted-foreground">
            Preferred dates and times are requests in Pakistan time, not confirmed slots.
            Availability must be confirmed by the treating team. Share only information needed for
            your enquiry; do not upload medical reports here.
          </p>
          {city === "multan" && service === "home_visit" ? (
            <HomeVisitForm initialCondition={initialCondition} intakeSummary={intakeSummary} />
          ) : (
            <ConsultationDetailsForm
              city={city}
              service={service}
              initialCondition={initialCondition}
              intakeSummary={intakeSummary}
            />
          )}
        </section>
      )}
    </div>
  );
}
function ConsultationDetailsForm({
  city,
  service,
  initialCondition,
  intakeSummary,
}: {
  city: BookingCity;
  service: BookingService;
  initialCondition?: string;
  intakeSummary?: string;
}) {
  const [values, setValues] = useState<HomeVisitFormValues>({
    full_name: "",
    phone: "",
    address: "",
    medical_condition: initialCondition ?? "",
    preferred_date: "",
    preferred_time: "",
    notes: intakeSummary ?? "",
  });
  const [error, setError] = useState("");
  const guard = useRef(createSingleSubmissionGuard());
  const change = (key: keyof HomeVisitFormValues, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setError("");
    guard.current.release();
  };
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!guard.current.enter()) return;
    const message = validateBookingDetails(values);
    if (message) {
      setError(message);
      guard.current.release();
      return;
    }
    trackBookingRequestHandoff(city, service);
    window.location.assign(bookingWhatsAppUrl(city, values, WHATSAPP_URL, service));
  }
  return (
    <form onSubmit={submit} className="grid min-w-0 gap-4 sm:grid-cols-2">
      <div>
        <label htmlFor="enquiry-name" className="mb-1.5 block text-sm font-semibold">
          Full name *
        </label>
        <input
          id="enquiry-name"
          name="full_name"
          autoComplete="name"
          maxLength={120}
          required
          className={inputClass}
          value={values.full_name}
          onChange={(event) => change("full_name", event.target.value)}
        />
      </div>
      <div>
        <label htmlFor="enquiry-phone" className="mb-1.5 block text-sm font-semibold">
          Phone / WhatsApp number *
        </label>
        <input
          id="enquiry-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          maxLength={24}
          required
          className={inputClass}
          value={values.phone}
          onChange={(event) => change("phone", event.target.value)}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="enquiry-condition" className="mb-1.5 block text-sm font-semibold">
          Main condition or reason for consultation *
        </label>
        <input
          id="enquiry-condition"
          name="medical_condition"
          maxLength={200}
          required
          className={inputClass}
          value={values.medical_condition}
          onChange={(event) => change("medical_condition", event.target.value)}
        />
      </div>
      <div className="order-first">
        <label htmlFor="enquiry-date" className="mb-1.5 block text-sm font-semibold">
          Preferred date *
        </label>
        <input
          id="enquiry-date"
          name="preferred_date"
          type="date"
          min={getLocalDateInputValue()}
          required
          className={inputClass}
          value={values.preferred_date}
          onChange={(event) => change("preferred_date", event.target.value)}
        />
      </div>
      <div className="order-first">
        <label htmlFor="enquiry-time" className="mb-1.5 block text-sm font-semibold">
          Preferred time (Pakistan) *
        </label>
        <input
          id="enquiry-time"
          name="preferred_time"
          type="time"
          required
          className={inputClass}
          value={values.preferred_time}
          onChange={(event) => change("preferred_time", event.target.value)}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="enquiry-notes" className="mb-1.5 block text-sm font-semibold">
          Optional notes
        </label>
        <textarea
          id="enquiry-notes"
          name="notes"
          rows={3}
          maxLength={1000}
          className={inputClass}
          value={values.notes}
          onChange={(event) => change("notes", event.target.value)}
        />
      </div>
      {error && (
        <p role="alert" className="text-sm font-medium text-destructive sm:col-span-2">
          {error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button type="submit" className={`${actionClass} w-full sm:w-auto`}>
          Send booking request on WhatsApp
        </button>
      </div>
    </form>
  );
}
