import { signOut } from "@/app/actions";
import {
  Button,
  ButtonLink,
  Link,
  TopNavigationLink,
} from "@/components/elanor-client";
import { isSupabaseConfigured } from "@/lib/env";
import { dictionaries } from "@/lib/i18n";
import { getLang } from "@/lib/i18n-server";
import { createClient } from "@/lib/supabase/server";

export async function AuthNav() {
  if (!isSupabaseConfigured()) return null;

  const lang = await getLang();
  const t = dictionaries[lang];

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return (
      <>
        <Link href="/login">{t.navSignIn}</Link>
        <ButtonLink href="/signup">{t.navGetStarted}</ButtonLink>
      </>
    );
  }

  return (
    <>
      <TopNavigationLink href="/dashboard">{t.navDashboard}</TopNavigationLink>
      <form action={signOut}>
        <Button type="submit" hierarchy="tertiary">
          {t.navSignOut}
        </Button>
      </form>
    </>
  );
}
