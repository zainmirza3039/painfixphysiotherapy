import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("booking choices display the shared appointment fees and session durations", async () => {
  const booking = await read("src/routes/book-appointment.tsx");
  const fees = await read("src/data/serviceFees.ts");

  assert.match(booking, /import \\{ SERVICE_FEES \\} from "@\\/data\\/serviceFees";/);
  assert.match(booking, /price: SERVICE_FEES\\.clinic\\.displayPrice/);
  assert.match(booking, /price: SERVICE_FEES\\.homeVisit\\.displayPrice/);
  assert.match(booking, /price: SERVICE_FEES\\.video\\.displayPrice/);
  assert.match(booking, /priceNote: SERVICE_FEES\\.homeVisit\\.description/);
  assert.match(
    booking,
    /const SESSION_DURATION = "Initial assessment: 45–60 min · Follow-up: 30–45 min"/,
  );
  assert.match(booking, /\\{price\\}/);
  assert.match(booking, /\\{duration\\}/);

  assert.match(fees, /amount: 2000/);
  assert.match(fees, /amount: 2500/);
  assert.match(fees, /amount: 1000/);
});
