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
  const hours = await read("src/components/site/constants.ts");

  for (const slug of ["dry-needling", "acupuncture"]) {
    assert.match(services, new RegExp('slug: "' + slug + '"'));
    assert.match(services, new RegExp('metaTitle: "' + (slug === "dry-needling" ? "Dry Needling" : "Acupuncture") + ' in Multan'));
    assert.match(services, /metaDescription:/);
    assert.match(services, /contraindications:/);
    assert.match(services, /evidence:/);
    assert.match(services, /Sterile single-use/);
    assert.match(extras, new RegExp('"' + slug + '"|\\b' + slug + ':'));
    assert.match(navigation, new RegExp('slug: "' + slug + '"'));
  }

  assert.match(services, /not the same as acupuncture/);
  assert.match(services, /Evidence for acupuncture varies/);
  assert.match(services, /pneumothorax/);
  assert.match(conditions, /"dry-needling"/);
  assert.match(conditions, /"acupuncture"/);
  assert.match(index, /serviceImages\\[service\\.slug\\] \\?/);
  assert.match(route, /faqLd\\(service\\.faqs\\)/);
  assert.match(route, /canonical\\(path\\)/);
  assert.match(hours, /11:00 AM – 4:00 PM/);
});
