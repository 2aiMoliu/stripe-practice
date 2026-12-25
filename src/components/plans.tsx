import { connection } from "next/server";
import {
  Card,
  GridItem,
  GridRoot,
  Heading,
  InlineCode,
  Stack,
  Text,
} from "@/components/elanor-client";
import { CheckoutButton } from "@/components/billing-buttons";
import { createAdminClient } from "@/lib/supabase/admin";

type ProductSummary = {
  name: string | null;
  description: string | null;
  active: boolean;
};

type PlanRow = {
  id: string;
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
      "id, unit_amount, currency, interval, interval_count, product:products(name, description, active)",
    );
    if (error) throw error;
    return (data ?? []) as PlanRow[];
  } catch (error) {
    console.error("Failed to load plans:", error);
    return null;
  }
}

function formatPrice(amount: number | null, currency: string | null): string {
  if (amount === null) return "Custom";
  const code = currency ?? "JPY";
  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: code,
  });
  // Stripe amounts are in the currency's smallest unit; JPY has no decimals.
  const fractionDigits = formatter.resolvedOptions().maximumFractionDigits ?? 2;
  return formatter.format(amount / 10 ** fractionDigits);
}

export async function Plans() {
  await connection();
  const serverKey =
    process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !serverKey) {
    return <Text>Configure Supabase to load plans.</Text>;
  }

  const rows = await loadPlans();
  if (rows === null) return <Text>Unable to load plans.</Text>;

  const plans = rows.filter(
    (row) => row.interval && row.product && !Array.isArray(row.product) && row.product.active,
  );

  if (plans.length === 0) {
    return (
      <Card>
        <Stack gap="small">
          <Heading level={2}>No plans yet</Heading>
          <Text>
            Create a product with a recurring price in Stripe, then run{" "}
            <InlineCode>bun run stripe:fixtures</InlineCode> while the Stripe CLI
            listener is active.
          </Text>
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
        return (
          <GridItem
            key={plan.id}
            span={{ base: "full", small: 6, medium: 4 }}
            render={<Card />}
          >
            <Stack gap="medium" align="stretch">
              <Stack gap="xSmall">
                <Heading level={2}>{product?.name ?? "Plan"}</Heading>
                {product?.description && <Text>{product.description}</Text>}
              </Stack>
              <Text>
                {formatPrice(plan.unit_amount, plan.currency)} / {plan.interval}
              </Text>
              <CheckoutButton priceId={plan.id} />
            </Stack>
          </GridItem>
        );
      })}
    </GridRoot>
  );
}
