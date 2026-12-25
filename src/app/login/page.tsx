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

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <Page style={{ maxInlineSize: "24rem" }}>
      <PageHeaderRoot>
        <PageHeaderRow>
          <PageHeaderTitle level={1}>Sign in</PageHeaderTitle>
        </PageHeaderRow>
      </PageHeaderRoot>
      <Stack gap="medium" align="stretch">
        <AuthForm mode="signin" action={signIn} />
        <Link href="/signup">Create an account</Link>
      </Stack>
    </Page>
  );
}
