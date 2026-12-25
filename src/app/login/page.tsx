import { signIn } from "@/app/actions";
import { AuthForm } from "@/components/auth-form";
import {
  Link,
  Page,
  PageHeaderRoot,
  PageHeaderRow,
  PageHeaderTitle,
  Stack,
} from "@/components/elanor-client";
import { dictionaries } from "@/lib/i18n";
import { getLang } from "@/lib/i18n-server";

export const instant = false;

export const metadata = { title: "Sign in" };

export default async function LoginPage() {
  const lang = await getLang();
  const t = dictionaries[lang];

  return (
    <Page style={{ maxInlineSize: "24rem" }}>
      <PageHeaderRoot>
        <PageHeaderRow>
          <PageHeaderTitle level={1}>{t.signInTitle}</PageHeaderTitle>
        </PageHeaderRow>
      </PageHeaderRoot>
      <Stack gap="medium" align="stretch">
        <AuthForm mode="signin" action={signIn} t={t} />
        <Link href="/signup">{t.authSwitchToSignUp}</Link>
      </Stack>
    </Page>
  );
}
