import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { clearPetCoverage } from "../supabase/functions/_shared/petCoverage";

// Execute the actual handler in isolation: no Stripe events or real account writes.
const source = readFileSync(new URL("../supabase/functions/payments-webhook/index.ts", import.meta.url), "utf8");
const start = source.indexOf("async function handleSubscriptionDeleted(");
const end = source.indexOf("async function handleWebhook(", start);
assert.ok(start >= 0 && end > start);
const handler = source.slice(start, end).replace("subscription: any, env: StripeEnv", "subscription, env");
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const writes: Array<{ table: string; value: any; filters: Array<[string, unknown]> }> = [];
let failTable: string | null = null;
const db = { from(table: string) { return { update(value: unknown) {
  const write = { table, value, filters: [] as Array<[string, unknown]> };
  writes.push(write);
  const chain = {
    eq(column: string, value: unknown) { write.filters.push([column,value]); return chain; },
    then(resolve: (value: unknown) => unknown) { return Promise.resolve({ error: table === failTable ? new Error("failed") : null }).then(resolve); },
  };
  return chain;
} }; } };
const run = new AsyncFunction("getSupabase", "FREE_MEMBERSHIP", "syncCoveredPets", "subscription", "env", `${handler}; return handleSubscriptionDeleted(subscription, env);`);
const subscription = { id: "test-subscription", metadata: { userId: "owner" } };
const invoke = () => run(() => db, () => ({ plan_type: "free", is_active: true, max_pets: 5 }), async (owner: string, slots: number) => {
  assert.equal(slots, 0);
  await clearPetCoverage(db, owner);
}, subscription, "live");
await invoke();
assert.deepEqual(writes.map(w => w.table), ["subscriptions", "memberships", "pets"]);
assert.equal(writes[1].value.plan_type, "free");
assert.equal(writes[1].value.max_pets, 5);
assert.deepEqual(writes[2].value, { is_covered: false, covered_at: null });
assert.deepEqual(writes[2].filters, [["owner_user_id", "owner"]]);
assert.deepEqual(writes[0].filters, [["stripe_subscription_id", "test-subscription"], ["environment", "live"]]);
failTable = "pets";
await assert.rejects(invoke(), /clear ended pet coverage/);
failTable = "memberships";
await assert.rejects(invoke(), /Membership cancellation sync failed/);
console.log("Actual cancellation handler clears pet coverage and retries failed writes.");