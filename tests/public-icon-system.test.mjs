import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) =>
  readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");

test("condition icon data uses Lucide components instead of emoji strings", () => {
  const conditions = source("data/conditions.ts");
  assert.match(conditions, /icon: LucideIcon/);
  assert.match(conditions, /from "lucide-react"/);
  assert.doesNotMatch(conditions, /icon:\s*["']/);

  const entries = [...conditions.matchAll(/slug: "([^"]+)",[\\s\\S]*?icon: ([A-Z]\\w+)/g)];
  assert.equal(entries.length, 16);
  assert.ok(entries.every((entry) => entry[2] !== undefined));
});

test("local landing condition cards render a consistently sized decorative icon", () => {
  const landing = source("components/site/LocalLandingPage.tsx");
  assert.match(landing, /<c\\.icon className="h-6 w-6" \\/>/);
  assert.match(landing, /grid h-11 w-11 shrink-0 place-items-center/);
  assert.doesNotMatch(landing, /\\{c\\.icon\\}/);
});

test("public-site Lucide icons share a 1.5px rounded outline and baseline alignment", () => {
  const styles = source("styles.css");
  assert.match(
    styles,
    /\\.painfix-public-site svg\\.lucide \\{[\\s\\S]*stroke-width:\\s*1\\.5;[\\s\\S]*stroke-linecap:\\s*round;[\\s\\S]*stroke-linejoin:\\s*round;[\\s\\S]*vertical-align:\\s*middle;/,
  );
});
