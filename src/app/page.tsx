import {
  ButtonLink,
  Heading,
  Page,
  Stack,
  Text,
} from "@/components/elanor-client";
import { dictionaries } from "@/lib/i18n";
import { getLang } from "@/lib/i18n-server";

export const instant = false;

export default async function HomePage() {
  const lang = await getLang();
  const t = dictionaries[lang];

  return (
    <Page>
      <Heading level={1} variant="marketing" size={1}>
        {t.homeHeading}
      </Heading>
      <Text>{t.homeText}</Text>
      <Stack direction="row" gap="small" wrap="wrap">
        <ButtonLink href="/signup">{t.homeCreateAccount}</ButtonLink>
        <ButtonLink href="/pricing" hierarchy="secondary">
          {t.homeViewPlans}
        </ButtonLink>
      </Stack>
    </Page>
  );
}
