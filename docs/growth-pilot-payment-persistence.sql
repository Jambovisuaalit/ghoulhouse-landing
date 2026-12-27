-- Review and test in isolated database before production migration.
begin;
create table public.growth_pilot_payments (
 checkout_session_id text primary key,
 organization_id uuid not null references public.organizations(id),
 stripe_event_id text not null unique,
 stripe_subscription_id text not null unique,
 stripe_customer_id text not null,
 amount_subtotal bigint not null check(amount_subtotal=75000),
 amount_total bigint not null check(amount_total>=amount_subtotal),
 currency text not null check(currency='eur'),
 received_at timestamptz not null default now(),
 fulfillment_status text not null default 'pending' check(fulfillment_status in ('pending','processed','review'))
);
alter table public.growth_pilot_payments enable row level security;
revoke all on public.growth_pilot_payments from public, anon, authenticated;
grant select,insert,update on public.growth_pilot_payments to service_role;
commit;
