import assert from "node:assert/strict";
import {
  getFlagModuleLoader,
  loadFlag,
  loadFlagImage,
  loadFlagModule,
  preloadFlag,
} from "../dist/dynamic.js";
import { settlements } from "../dist/index.js";
import { installTestImage } from "./helpers/test-image.js";

const ImageCtor = installTestImage();

assert.equal(loadFlag, loadFlagImage);

const vladimirLoader = getFlagModuleLoader("vladimir");
assert.equal(typeof vladimirLoader, "function");
assert.equal(getFlagModuleLoader(" VLADIMIR "), vladimirLoader);
assert.equal(getFlagModuleLoader("Владимир"), vladimirLoader);
assert.equal(getFlagModuleLoader("YURYEV_POLSKY"), getFlagModuleLoader("yuryev-polsky"));
assert.equal(getFlagModuleLoader("Yuriev Polsky"), getFlagModuleLoader("yuryev-polsky"));
assert.equal(getFlagModuleLoader("unknown"), undefined);

assert.doesNotThrow(() => preloadFlag("vladimir"));
assert.doesNotThrow(() => preloadFlag("unknown"));

const vladimirModule = await loadFlagModule("Vladimir");
assert.equal(vladimirModule.default, vladimirModule.createImage);
assert.equal(typeof vladimirModule.createImage, "function");
assert.ok(vladimirModule.src.endsWith("/flags/vladimir.svg"));

const moduleImage = vladimirModule.createImage({ className: "module-image" });
assert.ok(moduleImage instanceof ImageCtor);
assert.equal(moduleImage.className, "module-image");
assert.ok(moduleImage.src.endsWith("/flags/vladimir.svg"));

const loadedImage = await loadFlagImage("VLADIMIR", {
  alt: "Lazy Vladimir",
  className: "loaded-image",
});
assert.ok(loadedImage instanceof ImageCtor);
assert.equal(loadedImage.alt, "Lazy Vladimir");
assert.equal(loadedImage.className, "loaded-image");
assert.equal(loadedImage.loading, "lazy");
assert.equal(loadedImage.decoding, "async");
assert.ok(loadedImage.src.endsWith("/flags/vladimir.svg"));

const aliasImage = await loadFlag("Yuriev Polsky", { alt: "Alias Yuryev-Polsky" });
assert.ok(aliasImage instanceof ImageCtor);
assert.equal(aliasImage.alt, "Alias Yuryev-Polsky");

await assert.rejects(
  () => loadFlagModule("unknown"),
  /Unknown Vladimir Oblast settlement: unknown/
);
await assert.rejects(
  () => loadFlagImage("unknown"),
  /Unknown Vladimir Oblast settlement: unknown/
);

for (const { slug, code, nameRu, flagAlt } of settlements) {
  const mod = await loadFlagModule(code);
  assert.equal(mod, await loadFlagModule(nameRu));
  assert.ok(mod.src.endsWith("/flags/" + slug + ".svg"));
  const image = await loadFlag(slug);
  assert.equal(image.src, mod.src);
  assert.match(flagAlt, /^Флаг(?: |: )\S/);
  assert.equal(image.alt, flagAlt);
}
