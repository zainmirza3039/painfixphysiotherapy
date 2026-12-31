import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, repo), "utf8");

test("homepage places the conditions grid directly after the hero and omits treatment cards", async () => {
  const source = await read("src/routes/index.tsx");
  assert.match(source, /<Hero\s*\/>\s*<Conditions\s*\/>/);
  assert.doesNotMatch(source, /import \{ Services \}|<Services\s*\/>/);
});

test("homepage displays the published clinician directory before the city clinic section", async () => {
  const source = await read("src/routes/index.tsx");
  assert.match(source, /loader:\s*\(\)\s*=>\s*listPublicClinicians\(\)/);
  assert.match(source, /const profiles = Route\.useLoaderData\(\);/);
  const cityServices = source.indexOf("<CityServices />");
  const teamSection = source.indexOf("<MeetDoctors initialProfiles={profiles} />");
  assert.ok(teamSection >= 0 && cityServices > teamSection);
});

test("city section focuses on the Multan clinic while home visits remain in their dedicated section", async () => {
  const source = await read("src/components/site/CityServices.tsx");
  assert.match(source, /Shalimar Colony, Multan/);
  assert.match(source, /CLINIC_ADDRESS/);
  assert.match(source, /OPENING_HOURS/);
  assert.match(source, /text-sm text-foreground/);
  assert.match(source, /text-foreground sm:text-base/);
  assert.match(source, /MAP_DIRECTIONS_URL/);
  assert.match(source, /Request a clinic appointment/);
  assert.doesNotMatch(
    source,
    /Clinic and home physiotherapy|Rahim Yar Khan|Ariba Babar|online physiotherapy/i,
  );
});

test("homepage has one booking entry while the booking page retains all appointment routes", async () => {
  const [hero, booking] = await Promise.all([
    read("src/components/site/Hero.tsx"),
    read("src/routes/book-appointment.tsx"),
  ]);
  assert.match(hero, /href="\\/book-appointment"/);
  assert.match(hero, /Book an appointment/);
  assert.match(booking, /Visit our clinic/);
  assert.match(booking, /Visit me at home/);
  assert.match(booking, /Talk to us online/);
});

test("homepage hero and metadata focus on Multan", async () => {
  const [hero, route] = await Promise.all([
    read("src/components/site/Hero.tsx"),
    read("src/routes/index.tsx"),
  ]);
  assert.ok(hero.includes("Shalimar Colony, Multan"));
  assert.match(
    hero,
    /home-hero__title-line">Best Physiotherapy Options[\s\S]*home-hero__accent">\{" in Multan"\}/,
  );
  assert.doesNotMatch(hero, /Rahim|Ariba/);
  assert.ok(route.includes("Best Physiotherapist in Multan | PainFix Physiotherapy Clinic"));
  assert.doesNotMatch(route, /Ariba Babar/);
});

test("city palette stays on the requested navy and green tokens", async () => {
  const source = await read("src/components/site/CityServices.tsx");
  assert.match(source, /bg-primary/);
  assert.match(source, /border-secondary/);
  assert.match(source, /text-secondary/);
});
