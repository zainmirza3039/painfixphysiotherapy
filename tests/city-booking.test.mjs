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
test("booking offers clinic, home and online services in Multan without city selection", () => {
  assert.deepEqual(
    bookingServices("multan").map((s) => s.value),
    ["clinic", "home_visit", "online"],
  );
  assert.deepEqual(bookingServices("other"), []);
  assert.deepEqual(bookingServices(""), []);
});
test("booking query prefills accept service only and ignore legacy city parameters", () => {
  assert.deepEqual(parseBookingSearch({ city: "rahim-yar-khan", service: "online" }), {
    service: "online",
  });
  assert.deepEqual(parseBookingSearch({ city: "other", service: "clinic" }), { service: "clinic" });
  assert.deepEqual(parseBookingSearch({ city: "invalid", service: "online" }), {
    service: "online",
  });
  assert.deepEqual(parseBookingSearch({ city: "multan", service: "home_visit" }), {
    service: "home_visit",
  });
});
test("clinician booking links preserve a validated clinician slug without a city parameter", () => {
  assert.deepEqual(
    parseBookingSearch({ service: "clinic", clinician: "dr-wasim-sajjad" }),
    { service: "clinic", clinician: "dr-wasim-sajjad" },
  );
  assert.deepEqual(parseBookingSearch({ clinician: "../admin" }), {});
  assert.deepEqual(parseBookingSearch({ clinician: "x".repeat(101) }), {});
  const profile = readFileSync(
    new URL("../src/components/site/DoctorProfile.tsx", import.meta.url),
    "utf8",
  );
  assert.match(profile, /search=\{\{ service: "clinic", clinician: doc\.slug \}\}/);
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

test("legacy city parameters do not alter the fixed Multan booking service area", () => {
  assert.deepEqual(parseBookingSearch({ city: "rahim-yar-khan", service: "online" }), {
    service: "online",
  });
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
    /window\.location\.assign\(bookingWhatsAppUrl\("multan", values, (?:whatsappUrl \?\? WHATSAPP_URL|WHATSAPP_URL), service\)\)/,
  );
  assert.match(component, /Send booking request on WhatsApp/);
  assert.doesNotMatch(component, /type="date"|type="time"|Preferred date|Preferred time/);
  assert.doesNotMatch(
    component,
    /Details ready below|Open WhatsApp with PainFix|CalendlyInline|booking-city|Choose your city/,
  );
});
test("booking delegates Multan home visits to existing form and never inserts online records", () => {
  const component = readFileSync(
    new URL("../src/components/site/CityBookingForm.tsx", import.meta.url),
    "utf8",
  );
  assert.match(component, /service === "home_visit"/);
  assert.match(component, /<HomeVisitForm/);
  assert.match(component, /whatsappUrl=\{whatsappUrl\}/);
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
    /window\.location\.assign\(bookingWhatsAppUrl\("multan", values, (?:whatsappUrl \?\? WHATSAPP_URL|WHATSAPP_URL), "home_visit"\)\)/,
  );
});
