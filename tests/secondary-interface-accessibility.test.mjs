import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("shared button sizes preserve a 44px minimum target and visible keyboard focus", async () => {
  const source = await read("src/components/ui/button.tsx");
  assert.match(source, /min-h-11/);
  assert.match(source, /focus-visible:ring-2/);
  assert.match(source, /icon: "h-11 w-11"/);
});

test("contact and home-visit forms use comfortable control sizes and focus indicators", async () => {
  const contact = await read("src/components/site/ContactForm.tsx");
  const homeVisit = await read("src/components/site/HomeVisitForm.tsx");
  assert.match(contact, /min-h-12 w-full rounded-xl border/);
  assert.match(contact, /role="status" aria-live="polite"/);
  assert.match(contact, /focus-visible:ring-2 focus-visible:ring-primary/);
  assert.match(homeVisit, /min-h-12 w-full rounded-xl border/);
  assert.match(homeVisit, /focus-visible:ring-2 focus-visible:ring-primary/);
});

test("footer patient links, secondary links and legal navigation have touch targets and focus styles", async () => {
  const source = await read("src/components/site/Footer.tsx");
  assert.match(source, /inline-flex min-h-11 items-center text-white\/80/);
  assert.match(source, /inline-flex min-h-11 items-center text-white\/75/);
  assert.match(source, /More from PainFix[\s\S]*focus-visible:ring-2/);
  assert.match(source, /aria-label="Legal"/);
  assert.match(source, /focus-visible:ring-offset-brand-navy/);
});
