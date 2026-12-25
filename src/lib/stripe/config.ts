import Stripe from "stripe";

// stripe@23 pins API version "2026-12-16.endive" by default.
export function getStripe(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured.");
  }

  return new Stripe(secretKey, {
    appInfo: { name: "stripe-practice", version: "1.0.0" },
  });
}
