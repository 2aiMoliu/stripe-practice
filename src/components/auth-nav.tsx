import { signOut } from "@/app/actions";
import {
  Button,
  ButtonLink,
  Link,
  TopNavigationLink,
} from "@/components/elanor-client";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export async function AuthNav() {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <>
        <Link href="/login">Sign in</Link>
        <ButtonLink href="/signup">Get started</ButtonLink>
      </>
    );
  }

  return (
    <>
      <TopNavigationLink href="/dashboard">Dashboard</TopNavigationLink>
      <form action={signOut}>
        <Button type="submit" hierarchy="tertiary">
          Sign out
        </Button>
      </form>
    </>
  );
}
