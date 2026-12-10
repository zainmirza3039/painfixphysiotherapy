import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import {
  bookingServices,
  parseBookingSearch,
  validateBookingDetails,
  bookingWhatsAppUrl,
} from "../src/lib/city-booking.ts";
const values = {
  full_name: " Test Patient ",
  phone: "+92 312 0102560",
  address: "",
  medical_condition: "Knee pain",
  preferred_date: "2027-01-20",
  preferred_time: "12:30",
  notes: "Please advise",
};
test("Multan supports clinic, home and online; other cities cannot offer physical services", () => {
  assert.deepEqual(
    bookingServices("multan").map((s) => s.value),
    ["clinic", "home_visit", "online"],
  );
  for (const city of ["other"])
    assert.deepEqual(
      bookingServices(city).map((s) => s.value),
      ["online"],
    );
  assert.deepEqual(bookingServices(""), []);
});
test("query prefills reject unknown cities and illegal city/service combinations", () => {
  assert.deepEqual(parseBookingSearch({ city: "rahim-yar-khan", service: "online" }), {});
  assert.deepEqual(parseBookingSearch({ city: "other", service: "clinic" }), { city: "other" });
  assert.deepEqual(parseBookingSearch({ city: "invalid", service: "online" }), {});
  assert.deepEqual(parseBookingSearch({ city: "multan", service: "home_visit" }), {
    city: "multan",
    service: "home_visit",
  });
});
test("clinician profile booking links preserve a validated clinician slug", () => {
  assert.deepEqual(
    parseBookingSearch({
      city: "multan",
      service: "clinic",
      clinician: "dr-wasim-sajjad",
    }),
    {
      city: "multan",
      service: "clinic",
      clinician: "dr-wasim-sajjad",
    },
  );
  assert.deepEqual(parseBookingSearch({ clinician: "../admin" }), {});
  assert.deepEqual(parseBookingSearch({ clinician: "x".repeat(101) }), {});
});

test("clinician profile booking displays only the selected clinician's published hours", () => {
  const profile = readFileSync(
    new URL("../src/components/site/DoctorProfile.tsx", import.meta.url),
    "utf8",
  );
  const booking = readFileSync(
    new URL("../src/routes/book-appointment.tsx", import.meta.url),
    "utf8",
  );
  assert.match(profile, /search=\{\{ city: "multan", service: "clinic", clinician: doc\.slug \}\}/);
  assert.match(booking, /getPublicClinicianBySlug\(deps\.clinicianSlug\)/);
  assert.match(booking, /selectedClinician\?\.consultationHoursEnabled/);
  assert.match(booking, /selectedClinician\?\.consultationHours/);
  assert.match(booking, /https:\/\/wa\.me\/\$\{selectedClinician\.whatsapp\}/);
  const wizard = readFileSync(
    new URL("../src/components/site/ConditionFirstBookingWizard.tsx", import.meta.url),
    "utf8",
  );
  const form = readFileSync(
    new URL("../src/components/site/CityBookingForm.tsx", import.meta.url),
    "utf8",
  );
  assert.match(wizard, /whatsappUrl=\{whatsappUrl\}/);
  assert.match(form, /bookingWhatsAppUrl\(city, values, whatsappUrl \?\? WHATSAPP_URL, service\)/);
  assert.match(booking, /Consultation hours have not been published for this clinician yet/);
  assert.match(booking, /confirmed only after the clinic responds/);
});

test("enquiry validation requires contact and condition details; date and time are optional", () => {
  assert.equal(validateBookingDetails(values, "2026-10-21"), null);
  for (const field of ["full_name", "phone", "medical_condition"])
    assert.ok(validateBookingDetails({ ...values, [field]: "" }, "2026-10-21"));
  for (const phone of ["123", "+1234567890123456", "phone123456789"])
    assert.ok(validateBookingDetails({ ...values, phone }, "2026-10-21"));
  assert.equal(
    validateBookingDetails({ ...values, preferred_date: "", preferred_time: "" }, "2026-10-21"),
    null,
  );
  for (const date of ["2020-01-01", "2027-02-30", "garbage"])
    assert.ok(validateBookingDetails({ ...values, preferred_date: date }, "2026-10-21"));
  assert.ok(validateBookingDetails({ ...values, preferred_time: "25:00" }, "2026-10-21"));
});
test("WhatsApp enquiry omits date and time when the patient has not selected a slot", () => {
  const url = new URL(
    bookingWhatsAppUrl(
      "multan",
      { ...values, preferred_date: "", preferred_time: "" },
      "https://wa.me/923143039582",
      "clinic",
    ),
  );
  const message = url.searchParams.get("text");
  assert.doesNotMatch(message, /Preferred date|Preferred time/);
});

test("retired city values cannot route enquiries to a former clinician", () => {
  assert.deepEqual(parseBookingSearch({ city: "rahim-yar-khan", service: "online" }), {});
  assert.deepEqual(bookingServices("rahim-yar-khan"), []);
});
test("all booking services route a complete prefilled request to PainFix WhatsApp", () => {
  for (const service of ["clinic", "home_visit", "online"]) {
    const url = new URL(
      bookingWhatsAppUrl(
        "multan",
        { ...values, address: "Shalimar Colony, Multan" },
        "https://wa.me/923143039582",
        service,
      ),
    );
    assert.equal(url.pathname, "/923143039582");
    const message = url.searchParams.get("text");
    assert.match(message, /Test Patient/);
    assert.match(message, /Knee pain/);
    assert.match(message, /2027-01-20/);
    assert.match(message, /12:30/);
    assert.match(message, /not a confirmed appointment/i);
    if (service === "home_visit") assert.match(message, /Shalimar Colony, Multan/);
  }
});
test("booking form submits directly to WhatsApp rather than a secondary preparation step", () => {
  const component = readFileSync(
    new URL("../src/components/site/CityBookingForm.tsx", import.meta.url),
    "utf8",
  );
  assert.match(
    component,
    /window\.location\.assign\(bookingWhatsAppUrl\(city, values, (?:whatsappUrl \?\? WHATSAPP_URL|WHATSAPP_URL), service\)\)/,
  );
  assert.match(component, /Send booking request on WhatsApp/);
  assert.doesNotMatch(component, /type="date"|type="time"|Preferred date|Preferred time/);
  assert.doesNotMatch(component, /Details ready below|Open WhatsApp with PainFix|CalendlyInline/);
});
test("booking delegates Multan home visits to existing form and never inserts online records", () => {
  const component = readFileSync(
    new URL("../src/components/site/CityBookingForm.tsx", import.meta.url),
    "utf8",
  );
  assert.match(component, /city === "multan" && service === "home_visit"/);
  assert.match(component, /<HomeVisitForm/);
  assert.match(component, /createSingleSubmissionGuard/);
  assert.match(component, /Send booking request on WhatsApp/);
  assert.doesNotMatch(component, /\.insert\(|home_visit_requests/);
  const home = readFileSync(
    new URL("../src/components/site/HomeVisitForm.tsx", import.meta.url),
    "utf8",
  );
  assert.match(home, /submitHomeVisitRequest/);
  assert.match(home, /home_visit_requests/);
  assert.match(
    home,
    /window\.location\.assign\(bookingWhatsAppUrl\("multan", values, WHATSAPP_URL, "home_visit"\)\)/,
  );
});
