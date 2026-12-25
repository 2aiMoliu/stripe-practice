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

export const metadata = { title: "Sign up" };

export default function SignupPage() {
  return (
    <Page style={{ maxInlineSize: "24rem" }}>
      <PageHeaderRoot>
        <PageHeaderRow>
          <PageHeaderTitle level={1}>Create account</PageHeaderTitle>
        </PageHeaderRow>
      </PageHeaderRoot>
      <Stack gap="medium" align="stretch">
        <AuthForm mode="signup" action={signUp} />
        <Link href="/login">Sign in</Link>
      </Stack>
    </Page>
  );
}
