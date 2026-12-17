import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const navbar = readFileSync(new URL("../src/components/site/Navbar.tsx", import.meta.url), "utf8");
const themeProvider = readFileSync(
  new URL("../src/components/site/ThemeProvider.tsx", import.meta.url),
  "utf8",
);
const themeToggle = readFileSync(
  new URL("../src/components/site/ThemeToggle.tsx", import.meta.url),
  "utf8",
);

test("public theme control is in the mobile navigation sidebar, not the header", () => {
  assert.equal((navbar.match(/<ThemeToggle\s*\/>/g) ?? []).length, 1);
  const sidebarStart = navbar.indexOf('id="mobile-navigation-panel"');
  assert.ok(sidebarStart >= 0, "mobile sidebar exists");
  assert.ok(navbar.indexOf("<ThemeToggle />") > sidebarStart, "theme switch is inside sidebar");
  const headerEnd = navbar.indexOf("{/* ---------- Mobile full-screen slide menu ---------- */}");
  assert.ok(headerEnd > 0);
  assert.ok(!navbar.slice(0, headerEnd).includes("<ThemeToggle />"), "header has no theme switch");
});

test("system preference is the default and missing preference support falls back to light", () => {
  assert.match(
    themeProvider,
    /return window\.matchMedia\("\(prefers-color-scheme: dark\)"\)\.matches \? "dark" : "light";/,
  );
  assert.match(themeProvider, /typeof window\.matchMedia !== "function"\) return "light"/);
  assert.match(themeProvider, /return stored \?\? getSystemTheme\(\);/);
  assert.match(themeProvider, /if \(readStored\(\)\) return;/);
  assert.match(themeProvider, /mq\.addEventListener\("change", onChange\)/);
});

test("sidebar theme switch exposes its state accessibly", () => {
  assert.match(themeToggle, /role="switch"/);
  assert.match(themeToggle, /aria-checked=\{isDark\}/);
  assert.match(themeToggle, /Dark mode/);
  assert.match(themeToggle, /isDark \? "On" : "Off"/);
});
