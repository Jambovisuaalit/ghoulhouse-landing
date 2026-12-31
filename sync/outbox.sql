begin;
create role landing_dispatch nologin;
create schema landing_sync;
revoke all on schema landing_sync from public;
grant usage on schema landing_sync to landing_dispatch;
create table landing_sync.outbox (
  lead_id uuid primary key,
  payload jsonb,
  attempts integer not null default 0,
  due timestamptz not null default now(),
  lease uuid,
  delivered timestamptz,
  failed boolean not null default false
);
create index pending_due on landing_sync.outbox(due) where delivered is null;
revoke all on landing_sync.outbox from public,anon,authenticated,service_role,landing_dispatch;

create function landing_sync.enqueue() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  insert into landing_sync.outbox(lead_id,payload) values(new.id,jsonb_build_object(
    'company',new.company,'name',new.name,'email',new.email,'phone',new.phone,
    'intent',new.intent,'service',new.service,'profile',new.profile,'website',new.website,
    'instagram',new.instagram,'message',new.message,'no_profile',new.no_profile));
  return new;
end $$;
create trigger queue_landing after insert on public.leads
  for each row when (new.source='ghoulhouse.fi') execute function landing_sync.enqueue();

create function landing_sync.claim() returns table(id uuid,data jsonb,token uuid)
language sql security definer set search_path='' as $$
  update landing_sync.outbox set lease=gen_random_uuid(), attempts=attempts+1,
    due=clock_timestamp()+interval '2 minutes'
  where lead_id=(select lead_id from landing_sync.outbox
    where delivered is null and due<=clock_timestamp()
    order by due limit 1 for update skip locked)
  returning lead_id,payload,lease
$$;

create function landing_sync.finish(p_token uuid, ok boolean) returns boolean
language sql security definer set search_path='' as $$
  update landing_sync.outbox set lease=null, failed=not ok,
    delivered=case when ok then clock_timestamp() end,
    payload=case when not ok then payload end,
    due=clock_timestamp()+make_interval(secs=>least(3600,15*power(2,least(attempts,8))))
  where ok is not null and lease=p_token and delivered is null returning true
$$;

create function landing_sync.alerts() returns bigint
language sql security definer set search_path='' as $$
  select count(*) from landing_sync.outbox where delivered is null
    and (failed or attempts>=3 or due<now()-interval '5 minutes')
$$;
revoke all on all functions in schema landing_sync from public,anon,authenticated,service_role,landing_dispatch;
grant execute on function landing_sync.claim(), landing_sync.finish(uuid,boolean),
  landing_sync.alerts() to landing_dispatch;
commit;
