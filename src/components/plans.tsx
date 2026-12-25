import { connection } from "next/server";
import {
  Card,
  GridItem,
  GridRoot,
  Heading,
  Stack,
  Text,
} from "@/components/elanor-client";
import { CheckoutButton } from "@/components/billing-buttons";
import { createAdminClient } from "@/lib/supabase/admin";
import { langTag, type Dict, type Lang } from "@/lib/i18n";

type ProductSummary = {
  name: string | null;
  description: string | null;
  active: boolean;
};

type PlanRow = {
  id: string;
  active: boolean | null;
  unit_amount: number | null;
  currency: string | null;
  interval: string | null;
  interval_count: number | null;
  product: ProductSummary | ProductSummary[] | null;
};

async function loadPlans(): Promise<PlanRow[] | null> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase.from("prices").select(
      "id, active, unit_amount, currency, interval, interval_count, product:products(name, description, active)",
    );
    if (error) throw error;
    return (data ?? []) as PlanRow[];
  } catch (error) {
    console.error("Failed to load plans:", error);
    return null;
  }
}

function formatPrice(
  amount: number | null,
  currency: string | null,
  lang: Lang,
): string {
  if (amount === null) return "Custom";
  const formatter = new Intl.NumberFormat(langTag(lang), {
    style: "currency",
    currency: currency ?? "JPY",
  });
  // Stripe amounts are in the currency's smallest unit; JPY has no decimals.
  const fractionDigits = formatter.resolvedOptions().maximumFractionDigits ?? 2;
  return formatter.format(amount / 10 ** fractionDigits);
}

export async function Plans({ lang, t }: { lang: Lang; t: Dict }) {
  await connection();
  const serverKey =
    process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !serverKey) {
    return <Text>{t.plansUnavailable}</Text>;
  }

  const rows = await loadPlans();
  if (rows === null) return <Text>{t.plansUnavailable}</Text>;

  // Late Stripe event replays can flip catalog rows back to active, so
  // filter on the price itself and not just its product.
  const plans = rows.filter(
    (row) =>
      row.active &&
      row.interval &&
      row.product &&
      !Array.isArray(row.product) &&
      row.product.active,
  );

  if (plans.length === 0) {
    return (
      <Card>
        <Stack gap="small">
          <Text>{t.plansEmpty}</Text>
        </Stack>
      </Card>
    );
  }

  return (
    <GridRoot>
      {plans.map((plan) => {
        const product = Array.isArray(plan.product)
          ? plan.product[0]
          : plan.product;
        const intervalLabel =
          plan.interval === "month" ? t.intervalMonth : plan.interval;
        return (
          <GridItem
            key={plan.id}
            span={{ base: "full", small: 6, medium: 4 }}
            render={<Card />}
          >
            <Stack gap="medium" align="stretch">
              <Stack gap="xSmall">
                <Heading level={2}>{product?.name ?? t.planLabel}</Heading>
                {product?.description && <Text>{product.description}</Text>}
              </Stack>
              <Text>
                {formatPrice(plan.unit_amount, plan.currency, lang)} / {intervalLabel}
              </Text>
              <CheckoutButton priceId={plan.id} t={t} />
            </Stack>
          </GridItem>
        );
      })}
    </GridRoot>
  );
}
