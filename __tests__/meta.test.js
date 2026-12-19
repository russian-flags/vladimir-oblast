import assert from "node:assert/strict";
import {
  normalizeSettlementInput,
  resolveSettlementSlug,
  settlementSlugs,
  settlements,
} from "../dist/meta.js";

assert.ok(Object.isFrozen(settlements), "settlements should be frozen");
assert.ok(Object.isFrozen(settlementSlugs), "settlementSlugs should be frozen");
assert.equal(settlements.length, 20);
assert.equal(settlementSlugs.length, settlements.length);
assert.deepEqual(
  settlementSlugs,
  settlements.map((settlement) => settlement.slug)
);
assert.equal(new Set(settlementSlugs).size, settlementSlugs.length);

assert.deepEqual(settlementSlugs, [
  "alexandrov",
  "vladimir",
  "gorokhovets",
  "gus-khrustalny",
  "kameshkovo",
  "karabanovo",
  "kirzhach",
  "kovrov",
  "kolchugino",
  "kosteryovo",
  "kurlovo",
  "lakinsk",
  "melenki",
  "pokrov",
  "raduzhny",
  "sobinka",
  "strunino",
  "suzdal",
  "yuryev-polsky",
  "murom"
]);

assert.equal(normalizeSettlementInput("  VLADIMIR  "), "vladimir");
assert.equal(normalizeSettlementInput("YURYEV_POLSKY"), "yuryev-polsky");
assert.equal(normalizeSettlementInput("Ёлка_Тест"), "елка-тест");

for (const settlement of settlements) {
  assert.equal(typeof settlement.nameRu, "string");
  assert.equal(typeof settlement.nameEn, "string");
  assert.ok(Array.isArray(settlement.aliases), "settlement aliases should be an array");
  assert.equal(resolveSettlementSlug(settlement.slug), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.code), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.nameRu), settlement.slug);
  assert.equal(resolveSettlementSlug(settlement.nameEn), settlement.slug);
  for (const alias of settlement.aliases) {
    assert.equal(resolveSettlementSlug(alias), settlement.slug);
  }
}

assert.equal(resolveSettlementSlug(" Владимир "), "vladimir");
assert.equal(resolveSettlementSlug("VLADIMIR"), "vladimir");
assert.equal(resolveSettlementSlug("YURYEV_POLSKY"), "yuryev-polsky");
assert.equal(resolveSettlementSlug("Юрьев-Польский"), "yuryev-polsky");
assert.equal(resolveSettlementSlug("Yuriev Polsky"), "yuryev-polsky");
assert.equal(resolveSettlementSlug("unknown"), undefined);
