import Stripe from "stripe";
import {
  deletePriceRecord,
  deleteProductRecord,
  manageSubscriptionStatusChange,
  upsertPriceRecord,
  upsertProductRecord,
} from "@/lib/supabase/admin";

const relevantEvents = new Set([
  "product.created",
  "product.updated",
  "product.deleted",
  "price.created",
  "price.updated",
  "price.deleted",
  "checkout.session.completed",
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
]);

export async function POST(request: Request) {
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return Response.json({ error: "Missing signature or webhook secret" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    // The signature covers the exact bytes Stripe sent, so pass raw text.
    // Static verification needs no API key, so catalog events sync even before
    // STRIPE_SECRET_KEY is configured.
    event = Stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error(`Webhook signature verification failed: ${message}`);
    return Response.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (!relevantEvents.has(event.type)) {
    return Response.json({ received: true });
  }

  try {
    switch (event.type) {
      case "product.created":
      case "product.updated":
        await upsertProductRecord(event.data.object);
        break;
      case "product.deleted":
        await deleteProductRecord(event.data.object);
        break;
      case "price.created":
      case "price.updated":
        await upsertPriceRecord(event.data.object);
        break;
      case "price.deleted":
        await deletePriceRecord(event.data.object);
        break;
      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const subscription = event.data.object;
        await manageSubscriptionStatusChange(
          subscription.id,
          subscription.customer as string,
        );
        break;
      }
      case "checkout.session.completed": {
        const session = event.data.object;
        if (session.mode === "subscription" && session.subscription) {
          await manageSubscriptionStatusChange(
            typeof session.subscription === "string"
              ? session.subscription
              : session.subscription.id,
            typeof session.customer === "string"
              ? session.customer
              : session.customer?.id,
          );
        }
        break;
      }
    }
  } catch (error) {
    console.error("Webhook handler failed:", error);
    // Non-2xx tells Stripe to retry delivery later.
    return Response.json({ error: "Webhook handler failed" }, { status: 500 });
  }

  return Response.json({ received: true });
}
