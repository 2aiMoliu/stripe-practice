-- Hosted projects can disable automatic table exposure. Grant API roles
-- explicitly so Stripe webhooks (service_role) and the app can read billing data.
grant usage on schema public to anon, authenticated, service_role;

grant select on public.products, public.prices to anon, authenticated, service_role;
grant select on public.customers, public.subscriptions to authenticated, service_role;

grant insert, update, delete on public.customers, public.products, public.prices, public.subscriptions to service_role;
