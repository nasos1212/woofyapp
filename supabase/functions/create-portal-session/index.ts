import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3";
import { type StripeEnv, createStripeClient } from "../_shared/stripe.ts";
import { ensureCardUpdateConfiguration } from "../_shared/paymentMethod.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const BodySchema = z.object({
  environment: z.enum(["sandbox", "live"]),
  returnUrl: z.string().url().regex(/^https?:\/\//),
  locale: z.enum(["en", "el"]).default("en"),
  // The app's in-app browser has no signed-in website session to return to.
  native: z.boolean().default(false),
});

const CLOSE_MESSAGE = {
  en: "Your new card is saved. Close this page to return to Wooffy.",
  el: "Η νέα κάρτα αποθηκεύτηκε. Κλείσε αυτή τη σελίδα για να επιστρέψεις στο Wooffy.",
};

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

/** Opens the secure page where a paid member changes the card on their membership. */
Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: corsHeaders });
  }

  try {
    const token = req.headers.get("Authorization")?.replace("Bearer ", "");
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);
    if (authError || !user) return json({ error: "Unauthorized" }, 401);

    const parsed = BodySchema.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return json({ error: "Invalid request", fields: parsed.error.flatten().fieldErrors }, 400);
    }
    const { environment, returnUrl, locale, native } = parsed.data;

    // Same lookup as change-subscription-plan, so both act on the same membership.
    const { data: subs, error: subsError } = await supabase
      .from("subscriptions")
      .select("stripe_customer_id, environment")
      .eq("user_id", user.id)
      .in("status", ["active", "trialing", "past_due"])
      .order("created_at", { ascending: false });
    if (subsError) throw new Error("Could not load the membership");
    const sub = subs?.find((s) => s.environment === environment) ?? subs?.[0];
    if (!sub?.stripe_customer_id) return json({ error: "No subscription found" }, 404);

    const stripe = createStripeClient(sub.environment as StripeEnv);
    const doneUrl = new URL(returnUrl);
    doneUrl.searchParams.set("card", "updated");

    const portal = await stripe.billingPortal.sessions.create({
      customer: sub.stripe_customer_id as string,
      configuration: await ensureCardUpdateConfiguration(stripe),
      locale,
      return_url: returnUrl,
      flow_data: {
        type: "payment_method_update",
        after_completion: native
          ? { type: "hosted_confirmation", hosted_confirmation: { custom_message: CLOSE_MESSAGE[locale] } }
          : { type: "redirect", redirect: { return_url: doneUrl.toString() } },
      },
    });

    return json({ url: portal.url }, 200);
  } catch (e) {
    console.error("create-portal-session error:", e instanceof Error ? e.message : "Unknown error");
    return json({ error: "Could not open the card page" }, 400);
  }
});
