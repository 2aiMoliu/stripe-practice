import { Card, Text } from "@/components/elanor-client";
import type { Dict } from "@/lib/i18n";

export async function CheckoutBanner({
  searchParams,
  t,
}: {
  searchParams: Promise<{ checkout?: string }>;
  t: Dict;
}) {
  const { checkout } = await searchParams;

  if (checkout === "success") {
    return (
      <Card>
        <Text>{t.checkoutSuccess}</Text>
      </Card>
    );
  }

  if (checkout === "cancelled") {
    return (
      <Card>
        <Text>{t.checkoutCancelled}</Text>
      </Card>
    );
  }

  return null;
}
