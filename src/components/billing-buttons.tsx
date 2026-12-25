"use client";

import { useState } from "react";
import { openBillingPortal, startCheckout } from "@/app/actions";
import { Button, Stack, Text } from "@/components/elanor-client";
import type { Dict } from "@/lib/i18n";

export function CheckoutButton({
  priceId,
  t,
}: {
  priceId: string;
  t: Dict;
}) {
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
    setError(result.error ?? t.checkoutStartFailed);
    setPending(false);
  }

  return (
    <Stack gap="small" align="stretch">
      <Button pending={pending} onClick={onClick}>
        {t.planSubscribe}
      </Button>
      {error && <Text>{error}</Text>}
    </Stack>
  );
}

export function PortalButton({ t }: { t: Dict }) {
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
    setError(result.error ?? t.portalOpenFailed);
    setPending(false);
  }

  return (
    <Stack gap="small">
      <Button hierarchy="secondary" pending={pending} onClick={onClick}>
        {t.manageBilling}
      </Button>
      {error && <Text>{error}</Text>}
    </Stack>
  );
}
