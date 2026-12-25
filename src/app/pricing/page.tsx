import { Suspense } from "react";
import {
  Page,
  PageHeaderDescription,
  PageHeaderRoot,
  PageHeaderRow,
  PageHeaderTitle,
} from "@/components/elanor-client";
import { Plans } from "@/components/plans";
import { dictionaries } from "@/lib/i18n";
import { getLang } from "@/lib/i18n-server";

export const instant = false;

export const metadata = { title: "Pricing" };

export default async function PricingPage() {
  const lang = await getLang();
  const t = dictionaries[lang];

  return (
    <Page>
      <PageHeaderRoot>
        <PageHeaderRow>
          <PageHeaderTitle level={1}>{t.pricingTitle}</PageHeaderTitle>
        </PageHeaderRow>
        <PageHeaderDescription>{t.pricingDescription}</PageHeaderDescription>
      </PageHeaderRoot>
      <Suspense fallback={null}>
        <Plans lang={lang} t={t} />
      </Suspense>
    </Page>
  );
}
