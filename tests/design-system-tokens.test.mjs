import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const repo = new URL("../", import.meta.url);

test("PainFix design tokens preserve the approved brand anchors", async () => {
  const styles = await readFile(new URL("src/styles.css", repo), "utf8");
  assert.match(styles, /--brand-navy:\s*#032e61/i);
  assert.match(styles, /--brand-green:\s*#00a859/i);
  assert.match(styles, /--brand-green-action:\s*#007a43/i);
  assert.match(styles, /--brand-teal:\s*#16a6a1/i);
  assert.match(styles, /--brand-teal-action:\s*#0f766e/i);
  assert.match(styles, /--brand-teal-soft:\s*#e5f4f2/i);
  assert.match(styles, /--color-brand-navy:\s*var\(--brand-navy\)/);
  assert.match(styles, /--color-brand-green:\s*var\(--brand-green\)/);
  assert.match(styles, /--color-brand-teal:\s*var\(--brand-teal\)/);
});

test("light and dark themes expose semantic surface, text, and control tokens", async () => {
  const styles = await readFile(new URL("src/styles.css", repo), "utf8");
  for (const token of [
    "--surface-page",
    "--surface-subtle",
    "--surface-muted",
    "--surface-raised",
    "--text-primary",
    "--text-secondary",
    "--border-subtle",
    "--border-control",
  ]) {
    assert.ok(styles.includes(token), `${token} is defined`);
  }
  assert.match(styles, /\.dark\s*\{[\s\S]*?--surface-page:\s*#0b1622/i);
  assert.match(styles, /\.dark\s*\{[\s\S]*?--text-primary:\s*#f5f8f7/i);
  assert.match(styles, /\.dark\s*\{[\s\S]*?--brand-teal:\s*#55c9c1/i);
  assert.match(styles, /--surface-subtle:\s*#eaf2f8/i);
  assert.match(styles, /--surface-muted:\s*#f4f7f5/i);
});

test("shared layout, typography, radius, and motion tokens are available", async () => {
  const styles = await readFile(new URL("src/styles.css", repo), "utf8");
  for (const token of [
    "--content-width",
    "--page-gutter",
    "--section-space",
    "--font-body",
    "--font-display",
    "--radius-control",
    "--radius-panel",
    "--motion-fast",
    "--motion-standard",
    "--motion-enter",
    "--motion-ease",
  ]) {
    assert.ok(styles.includes(token), `${token} is defined`);
  }
  assert.match(styles, /\.site-container\s*\{/);
  assert.match(styles, /\.section-shell\s*\{/);
  assert.match(styles, /\.surface-panel\s*\{/);
  assert.match(styles, /\.interactive-surface\s*\{/);
  assert.match(styles, /\.interactive-surface\s*\{[\s\S]*?transition:\s*none;/);
});
