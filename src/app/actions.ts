"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  createBillingPortalSession,
  createCheckoutSession,
} from "@/lib/stripe/billing";
import { dictionaries, isLang, LANG_COOKIE } from "@/lib/i18n";
import { getLang } from "@/lib/i18n-server";

export async function setLang(formData: FormData): Promise<void> {
  const value = String(formData.get("lang") ?? "");
  if (!isLang(value)) return;

  const store = await cookies();
  store.set(LANG_COOKIE, value, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  refresh();
}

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
    const t = dictionaries[await getLang()];
    return { error: null, message: t.checkEmailConfirm };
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

  if (error || !user) {
    return { error: dictionaries[await getLang()].signInRequired };
  }

  try {
    const url = await createCheckoutSession({
      userId: user.id,
      email: user.email ?? "",
      priceId,
    });
    return { url };
  } catch (cause) {
    console.error("Checkout failed:", cause);
    return { error: dictionaries[await getLang()].checkoutStartFailed };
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

  if (error || !user) {
    return { error: dictionaries[await getLang()].signInToContinue };
  }

  try {
    return { url: await createBillingPortalSession(user.id) };
  } catch (cause) {
    console.error("Billing portal failed:", cause);
    return { error: dictionaries[await getLang()].portalOpenFailed };
  }
}
