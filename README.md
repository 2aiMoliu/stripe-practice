# Stripe Practice

Next.js 16 + Supabase Auth/Postgres + Stripe Billing (Checkout, Customer Portal, webhooks).

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack, Cache Components) |
| Auth & DB | Supabase Auth (`@supabase/ssr`, cookie sessions, `proxy.ts`), Postgres + RLS |
| Payments | Stripe SDK 23 (`stripe`), Checkout Sessions, Billing Portal, signed webhooks |
| UI | [Elanor](https://elanor.earendil.com) design system (`@earendil-works/elanor-react`, `elanor` brand tokens), see [ADR 0001](docs/adr/0001-elanor-design-system.md) |

## Flow

```mermaid
sequenceDiagram
  actor User
  participant App as Next.js
  participant SB as Supabase
  participant Stripe
  User->>App: Sign up / sign in
  App->>SB: Auth (cookie session)
  User->>App: Subscribe (Server Action)
  App->>Stripe: Create Checkout Session
  Stripe-->>User: Hosted payment page
  Stripe->>App: POST /api/webhooks (signed)
  App->>SB: Upsert products / prices / subscriptions
```

## Setup

1. Install dependencies: `bun install`
2. Copy `.env.example` to `.env.local` and fill in keys.
   - New Supabase projects use `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `SUPABASE_SECRET_KEY`.
   - Legacy projects can use `SUPABASE_SERVICE_ROLE_KEY` instead of `SUPABASE_SECRET_KEY`.
3. Start local Supabase: `bun run supabase:start` (applies `supabase/migrations/`).
4. Run `bun run supabase:status` and paste the API URL, publishable key, and secret key into `.env.local`.
5. Install the Stripe CLI, run `bun run stripe:login`, then `bun run stripe:listen` in a separate terminal.
6. Paste the `whsec_...` signing secret from the listener into `.env.local`, plus your `sk_test_...` key.
7. Start the app: `bun run dev`, then create sample products: `bun run stripe:fixtures`.
   - Webhook events sync the new products and prices into Supabase so they appear on `/pricing`.

## Key files

| Path | Purpose |
| --- | --- |
| `src/proxy.ts`, `src/lib/supabase/proxy.ts` | Session refresh with `getClaims()` |
| `src/lib/supabase/server.ts`, `client.ts` | Cookie-based Supabase clients (`getAll`/`setAll`) |
| `src/lib/supabase/admin.ts` | Service-role client and Stripe-to-Supabase sync helpers |
| `src/lib/stripe/config.ts`, `billing.ts` | Stripe client, Checkout and Portal sessions |
| `src/app/api/webhooks/route.ts` | Signature verification and event handling |
| `src/app/actions.ts` | Auth, checkout, and portal Server Actions |
| `supabase/migrations/` | `customers`, `products`, `prices`, `subscriptions` + RLS |
| `supabase/stripe-fixtures.json` | Sample test products and prices |

## Checks

- `bun check`
- `bun lint`
- `bun run build`
- `GET /api/health` reports which environment variables are still missing.
