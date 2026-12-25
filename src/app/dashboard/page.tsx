import { Suspense } from "react";
import {
  Page,
  PageHeaderRoot,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/elanor-client";
import { CheckoutBanner } from "@/components/checkout-banner";
import { DashboardContent } from "@/components/dashboard-content";
import { SetupNotice } from "@/components/setup-notice";

export const metadata = { title: "Dashboard" };

export default function DashboardPage({
  searchParams,
}: PageProps<"/dashboard">) {
  return (
    <Page>
      <PageHeaderRoot>
        <PageHeaderRow>
          <PageHeaderTitle level={1}>Dashboard</PageHeaderTitle>
        </PageHeaderRow>
      </PageHeaderRoot>
      <Suspense fallback={null}>
        <CheckoutBanner searchParams={searchParams} />
      </Suspense>
      <Suspense fallback={null}>
        <DashboardContent />
      </Suspense>
      <Suspense fallback={null}>
        <SetupNotice />
      </Suspense>
    </Page>
  );
}
