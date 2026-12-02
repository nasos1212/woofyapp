import assert from "node:assert/strict";
import { validateCoverageSelection, resolveCoveredPetIds, loadCoverageSelection, clearPetCoverage, hasPaidCoverageAccess } from "../supabase/functions/_shared/petCoverage";

const pets = [{ id: "Kobe", is_covered: false, covered_at: null }, { id: "Test", is_covered: false, covered_at: null }];
assert.deepEqual(validateCoverageSelection(pets, ["Test"], "wooffy_solo_yearly", false), ["Test"]);
assert.throws(() => validateCoverageSelection(pets, [], "wooffy_solo_yearly", false));
assert.throws(() => validateCoverageSelection(pets, ["Kobe", "Test"], "wooffy_solo_yearly", false));
assert.throws(() => validateCoverageSelection(pets, ["other-owner"], "wooffy_solo_yearly", false));
assert.deepEqual(resolveCoveredPetIds(pets, 1, { coverage_price: "wooffy_solo_yearly", covered_pet_ids: '["Test"]', coverage_selected_at: "2026-11-19T00:00:00Z" }, "wooffy_solo_yearly"), ["Test"]);
const locked = [{ ...pets[0], is_covered: true, covered_at: "2026-11-19T00:00:00Z" }, pets[1]];
assert.throws(() => validateCoverageSelection(locked, ["Test"], "wooffy_solo_yearly", true, new Date("2027-03-19T00:00:00Z")));
assert.deepEqual(validateCoverageSelection(locked, ["Kobe", "Test"], "wooffy_duo_yearly", true), ["Kobe", "Test"]);
assert.deepEqual(resolveCoveredPetIds(pets, 0), []);
assert.deepEqual(validateCoverageSelection(locked, ["Test"], "wooffy_solo_yearly", true, new Date("2027-11-20T00:00:00Z")), ["Test"]);
assert.deepEqual(resolveCoveredPetIds([{ ...pets[0], is_covered: true, covered_at: "2026-12-20T00:00:00Z" }, pets[1]], 1, { coverage_price: "wooffy_solo_yearly", covered_pet_ids: '["Test"]', coverage_selected_at: "2026-11-19T00:00:00Z" }, "wooffy_solo_yearly"), ["Kobe"]);
assert.deepEqual(resolveCoveredPetIds(locked, 1, { coverage_price: "wooffy_duo_yearly", covered_pet_ids: '["Test","Kobe"]' }, "wooffy_solo_yearly"), ["Kobe"]);
console.log("Pre-payment pet selection, ownership, plan limits, locks and paid coverage pass.");

const lapsedPets = pets.map(p => ({ ...p, is_covered: true, covered_at: new Date().toISOString() }));
function checkoutDb(membership: { plan_type: string; is_active: boolean; expires_at: string } | null, error: unknown = null) {
  return { from(table: string) { return { select() { return { eq() {
    return table === "pets" ? Promise.resolve({ data: lapsedPets, error: null }) : { maybeSingle: async () => ({ data: membership, error }) };
  } }; } }; } };
}
const future = new Date(Date.now() + 86400000).toISOString();
const free = { plan_type: "free", is_active: true, expires_at: future };
assert.deepEqual(await loadCoverageSelection(checkoutDb(free), "owner", ["Test"], "wooffy_solo_yearly", true), ["Test"], "Lapsed Duo can buy Solo and choose a different pet despite stale flags");
assert.deepEqual(await loadCoverageSelection(checkoutDb(null), "owner", ["Test"], "wooffy_solo_yearly", true), ["Test"]);
await assert.rejects(loadCoverageSelection(checkoutDb({ ...free, plan_type: "duo" }), "owner", ["Test"], "wooffy_solo_yearly", true), /locked pets/, "Active paid locks remain enforced");
assert.equal(hasPaidCoverageAccess({ ...free, plan_type: "duo", is_active: false }), false);
assert.equal(hasPaidCoverageAccess({ ...free, plan_type: "duo", expires_at: "2020-01-01T00:00:00Z" }), false);
await assert.rejects(loadCoverageSelection(checkoutDb(free, new Error("read failed")), "owner", ["Test"], "wooffy_solo_yearly", true), /load your membership/);
let cleared: unknown;
let ownerFilter: unknown;
await clearPetCoverage({ from(table: string) {
  assert.equal(table, "pets");
  return { update(value: unknown) { cleared = value; return { eq(column: string, owner: string) { ownerFilter = [column, owner]; return Promise.resolve({ error: null }); } }; } };
} }, "owner");
assert.deepEqual(cleared, { is_covered: false, covered_at: null });
assert.deepEqual(ownerFilter, ["owner_user_id", "owner"]);
await assert.rejects(clearPetCoverage({ from() { return { update() { return { eq: async () => ({ error: new Error("write failed") }) }; } }; } }, "owner"), /clear ended pet coverage/, "Coverage failures must trigger webhook retry");
console.log("Lapsed checkout access, active coverage locks and cancellation cleanup pass.");