import type { Metadata } from "next";
import { Suspense } from "react";
import {
  Container,
  LayoutBody,
  LayoutFooter,
  LayoutHeader,
  LayoutMain,
  LayoutRoot,
  Link,
  TopNavigationActions,
  TopNavigationIdentity,
  TopNavigationLink,
  TopNavigationNavigation,
  TopNavigationRoot,
} from "@/components/elanor-client";
import { AuthNav } from "@/components/auth-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Practice",
  description: "Subscriptions with Next.js, Supabase Auth, and Stripe Billing",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <LayoutRoot>
          <LayoutHeader
            render={
              <TopNavigationRoot
                style={{
                  paddingInline:
                    "var(--semantic-dimension-space-padding-xLarge)",
                }}
              />
            }
          >
            <TopNavigationIdentity>
              <Link href="/">Stripe Practice</Link>
            </TopNavigationIdentity>
            <TopNavigationNavigation>
              <nav
                aria-label="Main"
                style={{
                  display: "flex",
                  gap: "var(--semantic-dimension-space-gap-medium)",
                }}
              >
                <TopNavigationLink href="/pricing">Pricing</TopNavigationLink>
              </nav>
            </TopNavigationNavigation>
            <TopNavigationActions>
              <Suspense fallback={null}>
                <AuthNav />
              </Suspense>
            </TopNavigationActions>
          </LayoutHeader>
          <Container render={<LayoutBody />}>
            <LayoutMain>
              <Container>{children}</Container>
            </LayoutMain>
          </Container>
          <LayoutFooter>
            <Container>
              <Link href="/" variant="inherit">
                Stripe Practice
              </Link>
            </Container>
          </LayoutFooter>
        </LayoutRoot>
      </body>
    </html>
  );
}
