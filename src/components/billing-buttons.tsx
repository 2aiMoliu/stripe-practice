"use client";

import { useState } from "react";
import { openBillingPortal, startCheckout } from "@/app/actions";
import { Button, Stack, Text } from "@/components/elanor-client";

export function CheckoutButton({ priceId }: { priceId: string }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onClick() {
    setPending(true);
    setError(null);
    const result = await startCheckout(priceId);
    if (result.url) {
      window.location.assign(result.url);
      return;
    }
    setError(result.error ?? "Unable to start checkout.");
    setPending(false);
  }

  return (
    <Stack gap="small" align="stretch">
      <Button pending={pending} onClick={onClick}>
        Subscribe
      </Button>
      {error && <Text>{error}</Text>}
    </Stack>
  );
}

export function PortalButton() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onClick() {
    setPending(true);
    setError(null);
    const result = await openBillingPortal();
    if (result.url) {
      window.location.assign(result.url);
      return;
    }
    setError(result.error ?? "Unable to open the billing portal.");
    setPending(false);
  }

  return (
    <Stack gap="small">
      <Button hierarchy="secondary" pending={pending} onClick={onClick}>
        Manage billing
      </Button>
      {error && <Text>{error}</Text>}
    </Stack>
  );
}
