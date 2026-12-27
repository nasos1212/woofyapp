import assert from "node:assert/strict";
import { applyNewestCard } from "../supabase/functions/_shared/paymentMethod";

// A card added after a decline must be the one charged; an older card must never take over.
type Card = { id: string; created: number };
const old: Card = { id: "declined", created: 100 };
const setup = (cards: Card[], customerDefault: string | null = null) => {
  const writes: string[] = [];
  const stripe = {
    customers: { retrieve: async () => ({ invoice_settings: { default_payment_method: customerDefault } }) },
    paymentMethods: {
      list: async () => ({ data: cards }),
      retrieve: async (id: string) => cards.find((c) => c.id === id),
    },
    subscriptions: { update: async (_id: string, v: any) => { writes.push(`plan:${v.default_payment_method}`); } },
    subscriptionSchedules: { update: async (_id: string, v: any) => { writes.push(`scheduled:${v.default_settings.default_payment_method}`); } },
  };
  return { stripe, writes };
};
const plan = { id: "sub", customer: "cus", default_payment_method: "declined" as string | null, schedule: null as string | null };
const check = async (cards: Card[], customerDefault: string | null, sub: typeof plan, expected: string[]) => {
  const { stripe, writes } = setup(cards, customerDefault);
  await applyNewestCard(stripe, sub);
  assert.deepEqual(writes, expected);
};

const added: Card = { id: "new", created: 200 };
const applePay: Card = { id: "applePay", created: 300 };

// Saved as the customer's default.
await check([added, old], "new", plan, ["plan:new"]);
await check([added, old], "new", { ...plan, schedule: "sched" }, ["scheduled:new", "plan:new"]);
// Apple Pay: attached, but never made the default. The latest one wins, even over an earlier default.
await check([applePay, added, old], null, plan, ["plan:applePay"]);
await check([applePay, added, old], "new", plan, ["plan:applePay"]);
// No card pinned to the plan.
await check([applePay, added], "new", { ...plan, default_payment_method: null }, ["plan:applePay"]);
await check([added], null, { ...plan, default_payment_method: null }, ["plan:new"]);
// Nothing newer to move to.
await check([old], null, plan, []);
await check([old, { id: "older", created: 50 }], "older", plan, []);

console.log("The newest added card, Apple Pay included, pays for upgrades and renewals; older cards never replace it.");
