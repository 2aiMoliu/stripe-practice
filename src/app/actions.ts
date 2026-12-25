"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  createBillingPortalSession,
  createCheckoutSession,
} from "@/lib/stripe/billing";

export type AuthState = { error: string | null; message?: string };

export async function signIn(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };

  redirect("/dashboard");
}

export async function signUp(
  _prevState: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) return { error: error.message };

  // When email confirmation is enabled, there is no session yet.
  if (!data.session) {
    return { error: null, message: "Check your email to confirm your account." };
  }

  redirect("/dashboard");
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function startCheckout(
  priceId: string,
): Promise<{ url?: string; error?: string }> {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return { error: "Sign in to start a subscription." };

  try {
    const url = await createCheckoutSession({
      userId: user.id,
      email: user.email ?? "",
      priceId,
    });
    return { url };
  } catch (cause) {
    console.error("Checkout failed:", cause);
    return { error: "Unable to start checkout. Check the server logs." };
  }
}

export async function openBillingPortal(): Promise<{
  url?: string;
  error?: string;
}> {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return { error: "Sign in to manage billing." };

  try {
    return { url: await createBillingPortalSession(user.id) };
  } catch (cause) {
    console.error("Billing portal failed:", cause);
    return { error: "Unable to open the billing portal." };
  }
}
