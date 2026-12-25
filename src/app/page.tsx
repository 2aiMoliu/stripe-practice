import { Suspense } from "react";
import {
  ButtonLink,
  Heading,
  Page,
  Stack,
  Text,
} from "@/components/elanor-client";
import { SetupNotice } from "@/components/setup-notice";

export default function HomePage() {
  return (
    <Page>
      <Heading level={1} variant="marketing" size={1}>
        Create an account, choose a plan, manage your subscription
      </Heading>
      <Text>
        Sign in to view your subscription, or start with a plan on the pricing
        page.
      </Text>
      <Stack direction="row" gap="small" wrap="wrap">
        <ButtonLink href="/signup">Create account</ButtonLink>
        <ButtonLink href="/pricing" hierarchy="secondary">
          View plans
        </ButtonLink>
      </Stack>
      <Suspense fallback={null}>
        <SetupNotice />
      </Suspense>
    </Page>
  );
}
