import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = (path) => readFileSync(new URL("../src/" + path, import.meta.url));

test("condition gallery uses the canonical filenames for duplicate symptom images", () => {
  const gallery = readFileSync(
    new URL("../src/data/conditionImageGallery.ts", import.meta.url),
    "utf8",
  );

  const aliases = [
    ["back-pain-upload.webp", "back-pain-symptom.webp", "backPain"],
    ["neck-pain-upload.webp", "neck-pain-symptom.webp", "neckPain"],
    ["sciatica-upload.webp", "sciatica-distribution.webp", "sciatica"],
  ];

  for (const [legacyName, canonicalName, variableName] of aliases) {
    assert.ok(
      gallery.includes(
        `import ${variableName} from "@/assets/conditions/${canonicalName}";`,
      ),
      `Expected ${variableName} to use canonical asset ${canonicalName}`,
    );
    assert.ok(
      !gallery.includes(`@/assets/conditions/${legacyName}`),
      `Legacy duplicate asset path must not be imported: ${legacyName}`,
    );

    const legacy = source("assets/conditions/" + legacyName);
    const canonical = source("assets/conditions/" + canonicalName);
    assert.deepEqual(
      legacy,
      canonical,
      `Expected ${legacyName} and ${canonicalName} to remain byte-identical aliases`,
    );
  }
});
