import { createClient } from "npm:@supabase/supabase-js@2";
import { type StripeEnv, createStripeClient, verifyWebhook } from "../_shared/stripe.ts";
import { applyNewestCard } from "../_shared/paymentMethod.ts";
import { clearPetCoverage, resolveCoveredPetIds } from "../_shared/petCoverage.ts";

let _supabase: ReturnType<typeof createClient> | null = null;
function getSupabase() {
  if (!_supabase) {
    _supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
  }
  return _supabase;
}

// Maps Stripe price lookup_keys → existing memberships.plan_type / max_pets
const PRICE_TO_PLAN: Record<string, { plan_type: string; max_pets: number }> = {
  wooffy_solo_yearly: { plan_type: "single", max_pets: 1 },
  wooffy_duo_yearly: { plan_type: "duo", max_pets: 2 },
  wooffy_pack_yearly: { plan_type: "family", max_pets: 5 },
};

const FREE_MEMBERSHIP = () => ({
  is_active: true,
  plan_type: "free",
  max_pets: 5,
  expires_at: new Date(Date.now() + 100 * 365 * 24 * 3600 * 1000).toISOString(),
});

async function syncMembership(
  userId: string,
  priceId: string | undefined,
  status: string,
  periodEnd: string | null,
  cancelAtPeriodEnd: boolean,
  metadata?: Record<string, string>,
) {
  if (!priceId) return;
  const mapping = PRICE_TO_PLAN[priceId];
  if (!mapping) {
    console.warn("Unknown price_id for membership sync:", priceId);
    return;
  }

  // Active access: active/trialing/past_due (Stripe still retrying)
  // OR canceled with grace period until period_end.
  const hasAccess =
    ["active", "trialing", "past_due"].includes(status) ||
    (status === "canceled" && periodEnd && new Date(periodEnd) > new Date());

  // Members never lose their account: without paid access they revert to an
  // active Free membership (they can still add pets).
  const updates: Record<string, unknown> = hasAccess
    ? {
        is_active: true,
        plan_type: mapping.plan_type,
        max_pets: mapping.max_pets,
        ...(periodEnd ? { expires_at: periodEnd } : {}),
      }
    : FREE_MEMBERSHIP();

  const { error } = await getSupabase()
    .from("memberships")
    .update(updates)
    .eq("user_id", userId);

  if (error) {
    console.error("Failed to sync membership for user", userId, error);
    throw new Error("Membership sync failed");
  }

  await syncCoveredPets(userId, hasAccess ? mapping.max_pets : 0, metadata, priceId);
}

// Keeps each member's covered pets in line with their plan slots.
// Already-covered pets keep their slots; free slots go to the oldest pets.
async function syncCoveredPets(userId: string, slots: number, metadata?: Record<string, string>, priceId?: string) {
  const supabase = getSupabase();
  if (slots === 0) {
    await clearPetCoverage(supabase, userId);
    return;
  }
  const { data: pets, error } = await supabase
    .from("pets")
    .select("id, is_covered, covered_at, created_at")
    .eq("owner_user_id", userId)
    .order("created_at", { ascending: true });

  if (error || !pets) {
    console.error("Failed to fetch pets for coverage sync", userId, error);
    return;
  }

  const selected = resolveCoveredPetIds(pets, slots, metadata, priceId);
  const toUncover = pets.filter(p => p.is_covered && !selected.includes(p.id));
  const toCover = pets.filter(p => !p.is_covered && selected.includes(p.id));

  if (toUncover.length > 0) {
    const { error: e } = await supabase
      .from("pets")
      .update({ is_covered: false, covered_at: null })
      .in("id", toUncover.map((p) => p.id));
    if (e) console.error("Failed to uncover pets", userId, e);
  }
  if (toCover.length > 0) {
    const { error: e } = await supabase
      .from("pets")
      .update({ is_covered: true, covered_at: new Date().toISOString() })
      .in("id", toCover.map((p) => p.id));
    if (e) console.error("Failed to cover pets", userId, e);
  }
}

async function upsertSubscription(subscription: any, env: StripeEnv) {
  const userId = subscription.metadata?.userId;
  if (!userId) {
    console.error("No userId in subscription metadata", subscription.id);
    return;
  }

  const item = subscription.items?.data?.[0];
  const priceId =
    item?.price?.lookup_key ||
    item?.price?.metadata?.lovable_external_id ||
    item?.price?.id;
  const productId = item?.price?.product;
  const periodStart =
    item?.current_period_start ?? subscription.current_period_start;
  const periodEnd =
    item?.current_period_end ?? subscription.current_period_end;
  const periodEndIso = periodEnd ? new Date(periodEnd * 1000).toISOString() : null;

  await getSupabase().from("subscriptions").upsert(
    {
      user_id: userId,
      stripe_subscription_id: subscription.id,
      stripe_customer_id: subscription.customer,
      product_id: productId,
      price_id: priceId,
      status: subscription.status,
      current_period_start: periodStart
        ? new Date(periodStart * 1000).toISOString()
        : null,
      current_period_end: periodEndIso,
      cancel_at_period_end: subscription.cancel_at_period_end || false,
      environment: env,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "stripe_subscription_id" },
  );

  await syncMembership(
    userId,
    priceId,
    subscription.status,
    periodEndIso,
    subscription.cancel_at_period_end || false,
    subscription.metadata,
  );
}

// A card added on the secure card page must also pay future renewals.
async function handleCardSaved(customer: string | { id: string } | null, env: StripeEnv) {
  const customerId = typeof customer === "string" ? customer : customer?.id;
  if (!customerId) return;
  const stripe = createStripeClient(env);
  const { data } = await stripe.subscriptions.list({ customer: customerId, limit: 100 });
  for (const subscription of data) await applyNewestCard(stripe, subscription);
}

async function handleSubscriptionDeleted(subscription: any, env: StripeEnv) {
  const { error: subscriptionError } = await getSupabase()
    .from("subscriptions")
    .update({ status: "canceled", updated_at: new Date().toISOString() })
    .eq("stripe_subscription_id", subscription.id)
    .eq("environment", env);
  if (subscriptionError) throw new Error("Subscription cancellation sync failed");

  const userId = subscription.metadata?.userId;
  if (userId) {
    // Revert to an active Free membership (never deactivate the account)
    const { error: membershipError } = await getSupabase()
      .from("memberships")
      .update(FREE_MEMBERSHIP())
      .eq("user_id", userId);
    if (membershipError) throw new Error("Membership cancellation sync failed");
    await syncCoveredPets(userId, 0);
  }
}

async function handleWebhook(req: Request, env: StripeEnv) {
  const event = await verifyWebhook(req, env);
  console.log("Stripe webhook event:", event.type, "(env:", env, ")");

  switch (event.type) {
    case "customer.subscription.created":
    case "customer.subscription.updated":
      await upsertSubscription(event.data.object, env);
      break;
    case "customer.subscription.deleted":
      await handleSubscriptionDeleted(event.data.object, env);
      break;
    // Apple Pay saves a card without touching the customer, so this event is the only sign of it.
    case "setup_intent.succeeded":
      await handleCardSaved(event.data.object.customer, env);
      break;
    case "customer.updated":
      if (event.data.object.invoice_settings?.default_payment_method) {
        await handleCardSaved(event.data.object, env);
      }
      break;
    default:
      console.log("Unhandled event:", event.type);
  }
}

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }
  const rawEnv = new URL(req.url).searchParams.get("env");
  if (rawEnv !== "sandbox" && rawEnv !== "live") {
    console.error("Webhook received with invalid env:", rawEnv);
    return new Response(JSON.stringify({ received: true, ignored: "invalid env" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }
  try {
    await handleWebhook(req, rawEnv);
    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("Webhook error:", e);
    return new Response("Webhook error", { status: 400 });
  }
});
