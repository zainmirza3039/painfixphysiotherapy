import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const navbar = readFileSync(new URL("../src/components/site/Navbar.tsx", import.meta.url), "utf8");

test("compact header keeps one accessible clinic-location Maps link", () => {
  assert.ok(navbar.includes("href={MAP_DIRECTIONS_URL}"));
  assert.ok(
    navbar.includes(
      "aria-label={`Get directions to PainFix Physiotherapy Clinic: ${CLINIC_ADDRESS}`}",
    ),
  );
  assert.ok(navbar.includes("Visit PainFix · Multan"));
  assert.ok(navbar.includes("focus-visible:ring-2"));
  assert.equal((navbar.match(/href=\{MAP_DIRECTIONS_URL\}/g) ?? []).length, 1);
  assert.ok(!navbar.includes("Get Directions"));
});
