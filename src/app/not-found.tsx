import { Link, Page, Heading, Text } from "@/components/elanor-client";
import { dictionaries } from "@/lib/i18n";
import { getLang } from "@/lib/i18n-server";

export const instant = false;

export default async function NotFound() {
  const lang = await getLang();
  const t = dictionaries[lang];

  return (
    <Page>
      <Heading level={1}>{t.notFoundTitle}</Heading>
      <Text>
        {t.notFoundText} <Link href="/">{t.notFoundBack}</Link>
      </Text>
    </Page>
  );
}
