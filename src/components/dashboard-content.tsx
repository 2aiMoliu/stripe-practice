import { redirect } from "next/navigation";
import { PortalButton } from "@/components/billing-buttons";
import {
  Card,
  Heading,
  Link,
  Stack,
  Text,
} from "@/components/elanor-client";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export async function DashboardContent() {
  if (!isSupabaseConfigured()) {
    return <Text>Configure Supabase Auth to view your account.</Text>;
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/dashboard");

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select(
      "status, cancel_at_period_end, current_period_end, price:prices(unit_amount, currency, interval, product:products(name))",
    )
    .eq("user_id", user.id)
    .in("status", ["active", "trialing", "past_due"])
    .order("created", { ascending: false })
    .limit(1)
    .maybeSingle();

  const price = Array.isArray(subscription?.price)
    ? subscription?.price[0]
    : subscription?.price;
  const product = Array.isArray(price?.product)
    ? price?.product[0]
    : price?.product;

  return (
    <Stack gap="large" align="stretch">
      <Card>
        <Stack gap="xSmall">
          <Text>Signed in as</Text>
          <Text>{user.email}</Text>
        </Stack>
      </Card>
      <Card>
        <Stack gap="small" align="stretch">
          <Heading level={2}>Subscription</Heading>
          {subscription ? (
            <>
              <Text>Plan: {product?.name ?? subscription.status}</Text>
              <Text>Status: {subscription.status.replace("_", " ")}</Text>
              <Text>
                Current period ends:{" "}
                {new Date(subscription.current_period_end).toLocaleDateString()}
              </Text>
              {subscription.cancel_at_period_end && (
                <Text>Cancels at the end of the current period.</Text>
              )}
              <PortalButton />
            </>
          ) : (
            <Text>
              No active subscription. <Link href="/pricing">View plans</Link>
            </Text>
          )}
        </Stack>
      </Card>
    </Stack>
  );
}
