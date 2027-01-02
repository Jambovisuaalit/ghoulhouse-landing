-- Candidate only; approved receiver must be deployed first. No table additions.
begin;
create or replace function public.submit_ghoulhouse_studio_lead_v1(
  p_rate_key text,
  p_intent text,
  p_company text,
  p_name text,
  p_email text,
  p_profile text,
  p_phone text default null::text,
  p_website text default null::text,
  p_instagram text default null::text,
  p_message text default null::text,
  p_service text default null::text,
  p_no_profile boolean default false
)
returns uuid
language plpgsql
security definer
set search_path to ''
as $function$
declare
  bucket_window timestamptz;
  bucket_count integer;
  new_id uuid;
  submission_fingerprint text;
begin
  if p_rate_key is null or p_rate_key !~ '^[0-9a-f]{64}$' then
    raise exception 'invalid_rate_key' using errcode = '22023';
  end if;

  if p_service is null or p_service not in ('websites', 'social', 'seo')
     or (p_intent = 'photos' and p_service <> 'social') then
    raise exception 'invalid_service' using errcode = '22023';
  end if;

  -- Hash only normalized business data, independent of IP/server instance.
  -- The lock, lead INSERT, notification trigger and fingerprint commit atomically.
  submission_fingerprint := encode(pg_catalog.sha256(convert_to(
    jsonb_build_array('ghoulhouse_studio', p_intent, trim(p_company), trim(p_name),
      nullif(lower(trim(coalesce(p_email, ''))), ''),
      case when coalesce(p_no_profile, false) then 'Ei vielä verkkosivua tai Instagramia' else trim(p_profile) end,
      nullif(trim(coalesce(p_phone, '')), ''),
      case when coalesce(p_no_profile, false) then null else nullif(trim(coalesce(p_website, '')), '') end,
      case when coalesce(p_no_profile, false) then null else nullif(trim(coalesce(p_instagram, '')), '') end,
      nullif(trim(coalesce(p_message, '')), ''), p_service, coalesce(p_no_profile, false)
    )::text, 'UTF8')), 'hex');
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(submission_fingerprint, 2));

  select lead_id into new_id from private.lead_submission_fingerprints
  where fingerprint = submission_fingerprint and expires_at > clock_timestamp();
  if new_id is not null then
    return new_id;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_rate_key, 1));

  delete from private.lead_rate_buckets
  where updated_at < now() - interval '1 day';

  insert into private.lead_rate_buckets(rate_key, window_started_at, request_count, updated_at)
  values (p_rate_key, now(), 0, now())
  on conflict (rate_key) do nothing;

  select window_started_at, request_count
    into bucket_window, bucket_count
  from private.lead_rate_buckets
  where rate_key = p_rate_key
  for update;

  if bucket_window <= now() - interval '10 minutes' then
    update private.lead_rate_buckets
    set window_started_at = now(), request_count = 1, updated_at = now()
    where rate_key = p_rate_key;
  elsif bucket_count >= 5 then
    raise exception 'rate_limited' using errcode = 'P0001';
  else
    update private.lead_rate_buckets
    set request_count = request_count + 1, updated_at = now()
    where rate_key = p_rate_key;
  end if;

  if p_service is not null and p_service not in ('websites', 'social', 'seo') then
    raise exception 'invalid_service' using errcode = '22023';
  end if;

  if coalesce(p_no_profile, false) then
    p_profile := 'Ei vielä verkkosivua tai Instagramia';
    p_website := null;
    p_instagram := null;
  end if;

  if p_intent is distinct from 'booking' then
    raise exception 'invalid_intent' using errcode = '22023';
  end if;

  if nullif(trim(p_company), '') is null
     or char_length(trim(p_company)) > 120
     or position(pg_catalog.chr(10) in p_company) > 0
     or position(pg_catalog.chr(13) in p_company) > 0 then
    raise exception 'invalid_company' using errcode = '22023';
  end if;

  if nullif(trim(p_name), '') is null
     or char_length(trim(p_name)) > 120
     or position(pg_catalog.chr(10) in p_name) > 0
     or position(pg_catalog.chr(13) in p_name) > 0 then
    raise exception 'invalid_name' using errcode = '22023';
  end if;

  if (nullif(trim(coalesce(p_email, '')), '') is null and nullif(trim(coalesce(p_phone, '')), '') is null)
     or (p_email is not null and char_length(trim(p_email)) > 254)
     or (nullif(trim(coalesce(p_email, '')), '') is not null and position('@' in p_email) <= 1)
     or (p_email is not null and position(' ' in p_email) > 0)
     or (p_email is not null and position(pg_catalog.chr(10) in p_email) > 0)
     or (p_email is not null and position(pg_catalog.chr(13) in p_email) > 0) then
    raise exception 'invalid_email' using errcode = '22023';
  end if;

  if nullif(trim(p_profile), '') is null or char_length(trim(p_profile)) > 300 then
    raise exception 'invalid_profile' using errcode = '22023';
  end if;

  if p_phone is not null and (
    char_length(trim(p_phone)) > 40
    or (
      nullif(trim(coalesce(p_email, '')), '') is null
      and length(regexp_replace(p_phone, '[^0-9]', '', 'g')) < 6
    )
  ) then
    raise exception 'invalid_phone' using errcode = '22023';
  end if;

  if p_website is not null and char_length(trim(p_website)) > 300 then
    raise exception 'invalid_website' using errcode = '22023';
  end if;

  if p_instagram is not null and char_length(trim(p_instagram)) > 120 then
    raise exception 'invalid_instagram' using errcode = '22023';
  end if;

  if p_message is not null and char_length(trim(p_message)) > 1200 then
    raise exception 'invalid_message' using errcode = '22023';
  end if;

  insert into public.leads (
    source, intent, company, name, email, profile, phone, website, instagram, message, service, no_profile
  ) values (
    'ghoulhouse_studio',
    p_intent,
    trim(p_company),
    trim(p_name),
    nullif(lower(trim(coalesce(p_email, ''))), ''),
    trim(p_profile),
    nullif(trim(coalesce(p_phone, '')), ''),
    nullif(trim(coalesce(p_website, '')), ''),
    nullif(trim(coalesce(p_instagram, '')), ''),
    nullif(trim(coalesce(p_message, '')), ''),
    coalesce(p_service, case when p_intent = 'photos' then 'social' end),
    coalesce(p_no_profile, false)
  )
  returning id into new_id;

  insert into private.lead_submission_fingerprints(fingerprint, lead_id, expires_at)
  values (submission_fingerprint, new_id, clock_timestamp() + interval '24 hours')
  on conflict (fingerprint) do update
    set lead_id = excluded.lead_id, expires_at = excluded.expires_at;

  delete from private.lead_submission_fingerprints where expires_at <= clock_timestamp();
  return new_id;
end;
$function$;

revoke all on function public.submit_ghoulhouse_studio_lead_v1(
  text,text,text,text,text,text,text,text,text,text,text,boolean
) from public, anon, authenticated;

grant execute on function public.submit_ghoulhouse_studio_lead_v1(
  text,text,text,text,text,text,text,text,text,text,text,boolean
) to service_role;

comment on function public.submit_ghoulhouse_studio_lead_v1(
  text,text,text,text,text,text,text,text,text,text,text,boolean
) is 'Trusted backend-only GhoulHouse lead ingest. The caller supplies a server-derived client hash after workload identity verification.';

-- Preserve the legacy payload byte-for-byte; only Studio adds the fixed attribution pair.
create or replace function landing_sync.enqueue() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  insert into landing_sync.outbox(lead_id,payload) values(new.id,jsonb_build_object(
    'company',new.company,'name',new.name,'email',new.email,'phone',new.phone,
    'intent',new.intent,'service',new.service,'profile',new.profile,'website',new.website,
    'instagram',new.instagram,'message',new.message,'no_profile',new.no_profile)
    || case when new.source='ghoulhouse_studio' then
      jsonb_build_object('source','ghoulhouse_studio','cost_center','01_Studio') else '{}'::jsonb end);
  return new;
end $$;
drop trigger queue_landing on public.leads;
create trigger queue_landing after insert on public.leads for each row
when (new.source in ('ghoulhouse.fi','ghoulhouse_studio')) execute function landing_sync.enqueue();
-- User-confirmed notification recipient. Existing immutable outbox payloads are retained.
create or replace function private.ghoulhouse_notification_payload(p_lead public.leads)
returns jsonb language plpgsql set search_path to '' as $function$
declare subject_line text; body_text text;
begin
  subject_line := case
    when p_lead.source = 'ghoulhouse_studio' then 'GhoulHouse Studio — yhteydenotto — ' || p_lead.company
    when p_lead.intent = 'booking' then 'GhoulHouse — ehdotuspyyntö — ' || p_lead.company
    else 'GhoulHouse — sisältöesimerkit — ' || p_lead.company
  end;

  body_text := concat_ws(E'\n',
    case when p_lead.intent = 'booking'
      then 'Uusi GhoulHouse ehdotuspyyntö'
      else 'Uusi GhoulHouse pyyntö kahdesta sisältöesimerkistä'
    end,
    '',
    case when p_lead.source='ghoulhouse_studio' then 'Lähde: ghoulhouse_studio / 01_Studio' end,
    'Intent: ' || p_lead.intent,
    'Palvelu: ' || coalesce(p_lead.service, 'Ei vielä tiedossa'),
    'Yritys: ' || p_lead.company,
    'Nimi: ' || p_lead.name,
    'Sähköposti: ' || coalesce(p_lead.email, '-'),
    'Verkkosivu / Instagram: ' || p_lead.profile,
    'Puhelin: ' || coalesce(p_lead.phone, '-'),
    'Verkkosivu: ' || coalesce(p_lead.website, '-'),
    'Instagram: ' || coalesce(p_lead.instagram, '-'),
    '',
    'Viesti:',
    coalesce(p_lead.message, '-')
  );

  return jsonb_build_object(
      'from', 'GhoulHouse <leads@ghoulhouse.fi>',
      'to', jsonb_build_array('hanna@ghoulhouse.fi'),
      'subject', subject_line,
      'text', body_text,
      'tags', jsonb_build_array(
        jsonb_build_object('name', 'source', 'value', 'ghoulhouse_lead'),
        jsonb_build_object('name', 'lead_id', 'value', p_lead.id::text)
      )
    ) || case when p_lead.email is not null
      then jsonb_build_object('reply_to', p_lead.email)
      else '{}'::jsonb
    end;
end;
$function$;
revoke all on function private.ghoulhouse_notification_payload(public.leads) from public, anon, authenticated;


commit;
