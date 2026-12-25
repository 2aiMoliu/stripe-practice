import { signUp } from "@/app/actions";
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

export const metadata = { title: "Sign up" };

export default async function SignupPage() {
  const lang = await getLang();
  const t = dictionaries[lang];

  return (
    <Page style={{ maxInlineSize: "24rem" }}>
      <PageHeaderRoot>
        <PageHeaderRow>
          <PageHeaderTitle level={1}>{t.signUpTitle}</PageHeaderTitle>
        </PageHeaderRow>
      </PageHeaderRoot>
      <Stack gap="medium" align="stretch">
        <AuthForm mode="signup" action={signUp} t={t} />
        <Link href="/login">{t.authSwitchToSignIn}</Link>
      </Stack>
    </Page>
  );
}
