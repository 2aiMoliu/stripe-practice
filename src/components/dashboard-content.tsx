import { redirect } from "next/navigation";
import {
  Card,
  Heading,
  Link,
  Stack,
  Text,
} from "@/components/elanor-client";
import { PortalButton } from "@/components/billing-buttons";
import { dictionaries } from "@/lib/i18n";
import { langTag, type Dict, type Lang } from "@/lib/i18n";
import { createClient } from "@/lib/supabase/server";

export async function DashboardContent({
  lang,
  t,
}: {
  lang: Lang;
  t: Dict;
}) {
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

  const rawStatus = subscription?.status;
  const knownStatus = rawStatus as keyof typeof t.statuses;
  const statusText =
    rawStatus && knownStatus in t.statuses
      ? t.statuses[knownStatus]
      : rawStatus?.replace("_", " ");

  return (
    <Stack gap="large" align="stretch">
      <Card>
        <Stack gap="xSmall">
          <Text>{t.signedInAs}</Text>
          <Text>{user.email}</Text>
        </Stack>
      </Card>
      <Card>
        <Stack gap="small" align="stretch">
          <Heading level={2}>{t.subscriptionHeading}</Heading>
          {subscription ? (
            <>
              <Text>
                {t.planLabel}: {product?.name ?? subscription.status}
              </Text>
              <Text>
                {t.statusLabel}: {statusText}
              </Text>
              <Text>
                {t.currentPeriodEnds}:{" "}
                {new Date(subscription.current_period_end).toLocaleDateString(
                  langTag(lang),
                )}
              </Text>
              {subscription.cancel_at_period_end && (
                <Text>{t.cancelsAtPeriodEnd}</Text>
              )}
              <PortalButton t={t} />
            </>
          ) : (
            <Text>
              {t.noActiveSubscription}{" "}
              <Link href="/pricing">{t.viewPlans}</Link>
            </Text>
          )}
        </Stack>
      </Card>
    </Stack>
  );
}
