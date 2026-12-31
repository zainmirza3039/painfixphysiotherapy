import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("contact page directs visitors to contact details without duplicate hero actions", async () => {
  const route = await read("src/routes/contact.tsx");
  const component = await read("src/components/site/Contact.tsx");
  assert.match(route, /primaryAction=\{\{ href: "#contact", label: "View contact details" \}\}/);
  assert.match(route, /showActions=\{false\}/);
  assert.match(component, /Clinic address/);
  assert.match(component, /Clinic hours/);
  assert.match(component, /Get directions/);
  assert.match(component, /<ContactForm \/>/);
});

test("booking page explains the three care pathways before selection", async () => {
  const source = await read("src/routes/book-appointment.tsx");
  assert.match(source, /Choose how you would like to receive care/);
  assert.match(source, /Select one option to continue/);
  assert.match(source, /aria-pressed=\{selected\}/);
  assert.match(source, /Request an online consultation/);
  assert.match(source, /video-appointment suitability and availability/);
  assert.match(source, /<ConditionFirstBookingWizard/);
});

test("home visit page keeps one bottom request and WhatsApp CTA while phone remains in the hero", async () => {
  const source = await read("src/routes/home-visit.tsx");
  assert.match(source, /href="#request"/);
  assert.match(source, /href=\{PHONE_TEL\}/);
  assert.match(source, /<HomeVisitForm \/>/);
  assert.match(source, /href=\{WHATSAPP_URL\}/);
  assert.equal((source.match(/\{PHONE_DISPLAY\}/g) ?? []).length, 1);
});
