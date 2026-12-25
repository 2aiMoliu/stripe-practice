import { Suspense } from "react";
import {
  Page,
  PageHeaderDescription,
  PageHeaderRoot,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/elanor-client";
import { Plans } from "@/components/plans";
import { SetupNotice } from "@/components/setup-notice";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <Page>
      <PageHeaderRoot>
        <PageHeaderRow>
          <PageHeaderTitle level={1}>Pricing</PageHeaderTitle>
        </PageHeaderRow>
        <PageHeaderDescription>Choose a subscription plan.</PageHeaderDescription>
      </PageHeaderRoot>
      <Suspense fallback={null}>
        <Plans />
      </Suspense>
      <Suspense fallback={null}>
        <SetupNotice />
      </Suspense>
    </Page>
  );
}
