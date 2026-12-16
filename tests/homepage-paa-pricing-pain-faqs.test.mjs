import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("homepage answers PAA pricing questions with confirmed appointment fees and durations", async () => {
  const faqs = await read("src/components/site/home-faqs.ts");
  const fees = await read("src/data/serviceFees.ts");

  assert.match(faqs, /How much does a physiotherapy session cost at PainFix\?/);
  assert.match(faqs, /How much does a one-hour physiotherapy session cost\?/);
  assert.match(faqs, /not a separate hourly tariff/);
  assert.match(faqs, /45–60 minutes/);
  assert.match(faqs, /30–45 minutes/);
  assert.match(fees, /amount: 2000/);
  assert.match(fees, /amount: 2500/);
  assert.match(fees, /amount: 1000/);
});

test("homepage answers the physiotherapy-for-pain question without promising outcomes", async () => {
  const faqs = await read("src/components/site/home-faqs.ts");
  assert.match(faqs, /Is physiotherapy good for pain\?/);
  assert.match(faqs, /individual assessment/);
  assert.match(faqs, /progress reviewed/);
  assert.match(faqs, /medical assessment/);
  assert.doesNotMatch(faqs, /guaranteed cure|permanent pain relief|works for every/i);
});

test("PAA FAQs remain the shared source for visible homepage content and FAQ structured data", async () => {
  const homepage = await read("src/routes/index.tsx");
  const faqComponent = await read("src/components/site/FAQ.tsx");
  assert.match(homepage, /faqLd\(homeFaqs\.map\(\(f\) => \(\{ q: f\.q, a: f\.a \}\)\)\)/);
  assert.match(homepage, /<FAQ \/>/);
  assert.match(faqComponent, /homeFaqs/);
});
