-- OS project only. Backward-compatible receiver; deploy before landing sender.
begin;
create or replace function landing_sync.receive_landing_lead_v1(p_id uuid, p_data jsonb)
returns uuid language plpgsql security definer set search_path='' as $$
declare
  org uuid;
  receipt uuid;
begin
  if p_id is null or p_data is null or jsonb_typeof(p_data)<>'object'
    or octet_length(p_data::text)>32768
    or p_data - array['company','name','email','phone','intent','service','profile',
                       'website','instagram','message','no_profile','source','cost_center'] <> '{}'::jsonb
    or ((p_data ? 'source' or p_data ? 'cost_center') and
      (p_data->>'source' is distinct from 'ghoulhouse_studio' or p_data->>'cost_center' is distinct from '01_Studio' or p_data->>'intent' is distinct from 'booking'))
    or exists(select from jsonb_each(p_data) where
      jsonb_typeof(value) not in ('string','null') and
      not (key='no_profile' and jsonb_typeof(value)='boolean'))
    or coalesce(length(trim(p_data->>'company')),0) not between 1 and 120
    or coalesce(length(trim(p_data->>'name')),0) not between 1 and 120
    or coalesce(trim(p_data->>'email'),'')='' and coalesce(trim(p_data->>'phone'),'')=''
  then raise exception 'invalid lead' using errcode='22023'; end if;

  select organization_id into strict org from landing_sync.binding for share;
  insert into landing_sync.receipts values(p_id, org, gen_random_uuid())
    on conflict (lead_id) do nothing returning intake_id into receipt;
  if found then
    insert into public.crm_intake_records
      (id,organization_id,source_name,source_version,source_row,source_kind,name,review_status,raw_record)
    values(receipt,org,case when p_data->>'source'='ghoulhouse_studio' then 'ghoulhouse_studio' else 'ghoulhouse.fi' end, 'landing-v1/'||p_id,0,'prospect',
           trim(p_data->>'company'),'HOLD',p_data);
  elsif not exists (
    select from landing_sync.receipts r join public.crm_intake_records i on i.id=r.intake_id
    where r.lead_id=p_id and r.organization_id=org and i.raw_record=p_data
  ) then raise exception 'conflicting replay' using errcode='22023';
  end if;
  return p_id;
end $$;
revoke all on function landing_sync.receive_landing_lead_v1(uuid,jsonb)
  from public,anon,authenticated,service_role;
grant execute on function landing_sync.receive_landing_lead_v1(uuid,jsonb) to landing_receiver;
commit;
