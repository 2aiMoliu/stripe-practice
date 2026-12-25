import { getAppOrigin } from "@/lib/origin";
import {
  createOrRetrieveCustomer,
  getStripeCustomerId,
} from "@/lib/supabase/admin";
import { getStripe } from "@/lib/stripe/config";

export async function createCheckoutSession({
  userId,
  email,
  priceId,
}: {
  userId: string;
  email: string;
  priceId: string;
}): Promise<string> {
  const stripe = getStripe();
  const price = await stripe.prices.retrieve(priceId);

  if (!price.active || price.type !== "recurring") {
    throw new Error("Selected price is not an active subscription price.");
  }

  const customer = await createOrRetrieveCustomer({ uuid: userId, email });
  const origin = await getAppOrigin();

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer,
    client_reference_id: userId,
    line_items: [{ price: price.id, quantity: 1 }],
    allow_promotion_codes: true,
    billing_address_collection: "auto",
    subscription_data: { metadata: { supabaseUUID: userId } },
    success_url: `${origin}/dashboard?checkout=success`,
    cancel_url: `${origin}/pricing?checkout=cancelled`,
  });

  if (!session.url) {
    throw new Error("Stripe did not return a Checkout URL.");
  }

  return session.url;
}

export async function createBillingPortalSession(userId: string): Promise<string> {
  const customer = await getStripeCustomerId(userId);
  if (!customer) {
    throw new Error("No Stripe customer found for this account.");
  }

  const origin = await getAppOrigin();
  const session = await getStripe().billingPortal.sessions.create({
    customer,
    return_url: `${origin}/dashboard`,
  });

  return session.url;
}
