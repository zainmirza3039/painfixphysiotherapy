import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

test("acupuncture and dry needling have dedicated, clinically qualified service pages", async () => {
  const services = await read("src/data/services.ts");
  const extras = await read("src/data/serviceExtras.ts");
  const conditions = await read("src/data/conditions.ts");
  const navigation = await read("src/components/site/constants.ts");
  const index = await read("src/routes/services.index.tsx");
  const route = await read("src/routes/services.$slug.tsx");

  for (const slug of ["dry-needling", "acupuncture"]) {
    assert.ok(services.includes('slug: "' + slug + '"'));
    assert.ok(
      services.includes(
        (slug === "dry-needling" ? "Dry Needling" : "Acupuncture") + " in Multan | PainFix",
      ),
    );
    assert.ok(extras.includes('"' + slug + '"') || extras.includes(slug + ":"));
    assert.ok(navigation.includes('slug: "' + slug + '"'));
  }

  assert.match(services, /not the same as acupuncture/);
  assert.match(services, /Evidence for acupuncture varies/);
  assert.match(services, /pneumothorax/);
  assert.match(conditions, /"dry-needling"/);
  assert.match(conditions, /"acupuncture"/);
  assert.match(index, /serviceImages\[service\.slug\] \?/);
  assert.match(route, /faqLd\(service\.faqs\)/);
  assert.match(route, /canonical\(path\)/);
});
