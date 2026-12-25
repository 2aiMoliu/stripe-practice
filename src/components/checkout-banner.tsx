import { Card, Text } from "@/components/elanor-client";

export async function CheckoutBanner({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { checkout } = await searchParams;

  if (checkout === "success") {
    return (
      <Card>
        <Text>Payment received. The subscription appears here once Stripe confirms it.</Text>
      </Card>
    );
  }

  if (checkout === "cancelled") {
    return (
      <Card>
        <Text>Checkout cancelled.</Text>
      </Card>
    );
  }

  return null;
}
