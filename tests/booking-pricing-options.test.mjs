import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("booking choices display the shared appointment fees and session durations", async () => {
  const booking = await read("src/routes/book-appointment.tsx");
  const fees = await read("src/data/serviceFees.ts");

  for (const expected of [
    'import { SERVICE_FEES } from "@/data/serviceFees";',
    "price: SERVICE_FEES.clinic.displayPrice",
    "price: SERVICE_FEES.homeVisit.displayPrice",
    "price: SERVICE_FEES.video.displayPrice",
    "priceNote: SERVICE_FEES.homeVisit.description",
    'const SESSION_DURATION = "Initial assessment: 45–60 min · Follow-up: 30–45 min"',
    "{price}",
    "{duration}",
  ]) {
    assert.ok(booking.includes(expected), `Missing booking pricing content: ${expected}`);
  }

  for (const amount of ["amount: 2000", "amount: 2500", "amount: 1000"]) {
    assert.ok(fees.includes(amount), `Missing shared fee: ${amount}`);
  }
});
