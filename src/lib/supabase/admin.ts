import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type Stripe from "stripe";
import { getSupabaseServerKey } from "@/lib/env";
import { getStripe } from "@/lib/stripe/config";

export function createAdminClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = getSupabaseServerKey();

  if (!url || !secretKey) {
    throw new Error(
      "Supabase server key is not configured. Set SUPABASE_SECRET_KEY (or SUPABASE_SERVICE_ROLE_KEY).",
    );
  }

  return createClient(url, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function toTimestamp(seconds: number | null | undefined): string | null {
  return typeof seconds === "number" ? new Date(seconds * 1000).toISOString() : null;
}

export async function upsertProductRecord(product: Stripe.Product) {
  const supabase = createAdminClient();
  const { error } = await supabase.from("products").upsert(
    {
      id: product.id,
      active: product.active,
      name: product.name ?? null,
      description: product.description ?? null,
      image: product.images?.[0] ?? null,
      metadata: product.metadata ?? {},
      created: toTimestamp(product.created),
      modified: toTimestamp((product as Stripe.Product & { modified?: number }).modified),
    },
    { onConflict: "id" },
  );
  if (error) throw error;
}

export async function deleteProductRecord(product: { id: string }) {
  const supabase = createAdminClient();
  const { error } = await supabase.from("products").delete().eq("id", product.id);
  if (error) throw error;
}

export async function upsertPriceRecord(price: Stripe.Price) {
  const supabase = createAdminClient();
  const productId =
    typeof price.product === "string" ? price.product : price.product.id;

  // Stripe does not guarantee event order; a price can arrive before its
  // product. Create a placeholder row without overwriting existing details.
  const { error: productError } = await supabase
    .from("products")
    .upsert({ id: productId, active: false }, { onConflict: "id", ignoreDuplicates: true });
  if (productError) throw productError;

  const { error } = await supabase.from("prices").upsert(
    {
      id: price.id,
      product_id: productId,
      active: price.active,
      description: price.nickname ?? null,
      unit_amount: price.unit_amount,
      currency: price.currency,
      type: price.type,
      interval: price.recurring?.interval ?? null,
      interval_count: price.recurring?.interval_count ?? null,
      trial_period_days: price.recurring?.trial_period_days ?? null,
      metadata: price.metadata ?? {},
      created: toTimestamp(price.created),
    },
    { onConflict: "id" },
  );
  if (error) throw error;
}

export async function deletePriceRecord(price: { id: string }) {
  const supabase = createAdminClient();
  const { error } = await supabase.from("prices").delete().eq("id", price.id);
  if (error) throw error;
}

export async function getStripeCustomerId(uuid: string): Promise<string | null> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("customers")
    .select("stripe_customer_id")
    .eq("id", uuid)
    .maybeSingle();
  if (error) throw error;
  return data?.stripe_customer_id ?? null;
}

export async function createOrRetrieveCustomer({
  uuid,
  email,
}: {
  uuid: string;
  email: string;
}): Promise<string> {
  const stripe = getStripe();
  const supabase = createAdminClient();

  const existing = await getStripeCustomerId(uuid);
  if (existing) return existing;

  const customer = await stripe.customers.create({
    email,
    metadata: { supabaseUUID: uuid },
  });

  const { error } = await supabase
    .from("customers")
    .update({ stripe_customer_id: customer.id })
    .eq("id", uuid);

  if (error) throw error;
  return customer.id;
}

export async function manageSubscriptionStatusChange(
  subscriptionId: string,
  stripeCustomerId?: string,
): Promise<void> {
  const stripe = getStripe();
  const supabase = createAdminClient();
  const subscription = await stripe.subscriptions.retrieve(subscriptionId);

  const customerId = stripeCustomerId ?? (subscription.customer as string);
  const { data: existingCustomer, error } = await supabase
    .from("customers")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .maybeSingle();
  if (error) throw error;

  let userId = existingCustomer?.id;

  if (!userId) {
    const supabaseUUID = subscription.metadata?.supabaseUUID;
    if (!supabaseUUID) {
      console.warn(`No Supabase customer found for Stripe customer ${customerId}`);
      return;
    }
    const linked = await supabase
      .from("customers")
      .update({ stripe_customer_id: customerId })
      .eq("id", supabaseUUID)
      .select("id")
      .maybeSingle();
    if (linked.error) throw linked.error;
    userId = linked.data?.id;
  }

  if (!userId) return;

  // Stripe API 2026-12-16 reports billing periods on subscription items.
  const firstItem = subscription.items.data[0];
  const { error: upsertError } = await supabase.from("subscriptions").upsert(
    {
      id: subscription.id,
      user_id: userId,
      metadata: subscription.metadata ?? {},
      status: subscription.status,
      price_id: firstItem?.price.id ?? null,
      quantity: firstItem?.quantity ?? 1,
      cancel_at_period_end: subscription.cancel_at_period_end,
      created: toTimestamp(subscription.created),
      current_period_start: toTimestamp(firstItem?.current_period_start),
      current_period_end: toTimestamp(firstItem?.current_period_end),
      ended_at: toTimestamp(subscription.ended_at),
      trial_start: toTimestamp(subscription.trial_start),
      trial_end: toTimestamp(subscription.trial_end),
      canceled_at: toTimestamp(subscription.canceled_at),
    },
    { onConflict: "id" },
  );
  if (upsertError) throw upsertError;
}
