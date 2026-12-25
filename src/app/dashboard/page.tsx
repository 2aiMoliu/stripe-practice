import { Suspense } from "react";
import {
  Page,
  PageHeaderRoot,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/elanor-client";
import { CheckoutBanner } from "@/components/checkout-banner";
import { DashboardContent } from "@/components/dashboard-content";
import { dictionaries } from "@/lib/i18n";
import { getLang } from "@/lib/i18n-server";

export const instant = false;

export const metadata = { title: "Dashboard" };

export default async function DashboardPage({
  searchParams,
}: PageProps<"/dashboard">) {
  const lang = await getLang();
  const t = dictionaries[lang];

  return (
    <Page>
      <PageHeaderRoot>
        <PageHeaderRow>
          <PageHeaderTitle level={1}>{t.dashboardTitle}</PageHeaderTitle>
        </PageHeaderRow>
      </PageHeaderRoot>
      <Suspense fallback={null}>
        <CheckoutBanner searchParams={searchParams} t={t} />
      </Suspense>
      <Suspense fallback={null}>
        <DashboardContent lang={lang} t={t} />
      </Suspense>
    </Page>
  );
}
