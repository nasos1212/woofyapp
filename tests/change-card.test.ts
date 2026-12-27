import assert from "node:assert/strict";
import { applyNewestCard } from "../supabase/functions/_shared/paymentMethod";

// A card added after a decline must be the one charged; an older card must never take over.
const setup = (newest: { id: string; created: number } | null) => {
  const writes: string[] = [];
  const stripe = {
    customers: { retrieve: async () => ({ invoice_settings: { default_payment_method: newest } }) },
    paymentMethods: { retrieve: async () => ({ id: "declined", created: 100 }) },
    subscriptions: { update: async (_id: string, v: any) => { writes.push(`plan:${v.default_payment_method}`); } },
    subscriptionSchedules: { update: async (_id: string, v: any) => { writes.push(`scheduled:${v.default_settings.default_payment_method}`); } },
  };
  return { stripe, writes };
};
const plan = { id: "sub", customer: "cus", default_payment_method: "declined", schedule: null as string | null };

const added = setup({ id: "new", created: 200 });
await applyNewestCard(added.stripe, plan);
assert.deepEqual(added.writes, ["plan:new"]);

const scheduled = setup({ id: "new", created: 200 });
await applyNewestCard(scheduled.stripe, { ...plan, schedule: "sched" });
assert.deepEqual(scheduled.writes, ["scheduled:new", "plan:new"]);

for (const newest of [null, { id: "older", created: 50 }, { id: "declined", created: 100 }]) {
  const unchanged = setup(newest);
  await applyNewestCard(unchanged.stripe, plan);
  assert.deepEqual(unchanged.writes, []);
}
console.log("A newly added card pays for upgrades and renewals; older cards never replace it.");
