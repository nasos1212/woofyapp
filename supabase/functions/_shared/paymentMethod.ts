/** Marks the portal configuration this app owns, so it never depends on dashboard defaults. */
const CARD_UPDATE_PURPOSE = "wooffy_card_update";

/**
 * Returns a portal configuration that only allows changing the payment method.
 * Live accounts start with no configuration at all, and sessions fail without one.
 */
export async function ensureCardUpdateConfiguration(stripe: any): Promise<string> {
  const existing = await stripe.billingPortal.configurations.list({ active: true, limit: 100 });
  const match = existing.data.find((c: any) =>
    c.metadata?.purpose === CARD_UPDATE_PURPOSE && c.features?.payment_method_update?.enabled
  );
  if (match) return match.id;

  // Cards and phone wallets only. The account's other methods, and Link's phone number
  // sign-up, would get in the way of someone who just needs to replace a card.
  const on = { display_preference: { preference: "on" } };
  const off = { display_preference: { preference: "off" } };
  const methods = await stripe.paymentMethodConfigurations.create({
    name: "Wooffy card change",
    card: on,
    apple_pay: on,
    google_pay: on,
    link: off,
    amazon_pay: off,
    satispay: off,
  });

  const created = await stripe.billingPortal.configurations.create({
    business_profile: {
      privacy_policy_url: "https://wooffy.app/terms",
      terms_of_service_url: "https://wooffy.app/terms",
    },
    features: {
      payment_method_update: { enabled: true, payment_method_configuration: methods.id },
    },
    metadata: { purpose: CARD_UPDATE_PURPOSE },
  });
  return created.id;
}

/**
 * The portal saves a new card as the customer's default, but checkout pinned the
 * original card to the subscription, and Stripe charges the pinned one first.
 * Moves the subscription to the customer's card when that card was added later.
 */
export async function applyNewestCard(stripe: any, subscription: any): Promise<boolean> {
  const customerId = typeof subscription.customer === "string" ? subscription.customer : subscription.customer?.id;
  const customer = await stripe.customers.retrieve(customerId, {
    expand: ["invoice_settings.default_payment_method"],
  });
  const newest = customer.invoice_settings?.default_payment_method;
  const current = subscription.default_payment_method;
  const currentId = typeof current === "string" ? current : current?.id;
  // With no pinned card, Stripe already charges the customer's default.
  if (!newest || !currentId || newest.id === currentId) return false;

  const pinned = await stripe.paymentMethods.retrieve(currentId);
  if (newest.created <= pinned.created) return false;

  // A scheduled plan change keeps its own copy of the card.
  const scheduleId = typeof subscription.schedule === "string" ? subscription.schedule : subscription.schedule?.id;
  if (scheduleId) {
    await stripe.subscriptionSchedules.update(scheduleId, {
      default_settings: { default_payment_method: newest.id },
    });
  }
  await stripe.subscriptions.update(subscription.id, { default_payment_method: newest.id });
  return true;
}

/** True when the bank or card, rather than the request, stopped the payment. */
export function isCardFailure(error: unknown): boolean {
  const e = error as { type?: string; statusCode?: number } | null;
  return e?.type === "StripeCardError" || e?.statusCode === 402;
}
