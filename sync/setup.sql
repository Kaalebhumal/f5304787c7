-- Majandusakadeemia ühe õppija edenemine. Käivita Supabase'i SQL-redaktoris.
-- Asenda allolev kohatäitja 32-märgilise sidumisvõtme UTF-8 teksti SHA-256
-- räsiga (64 väikest kuueteistkümnendmärki). Võtit ennast siia ei kirjutata.
-- Hoia academy_private väljaspool Data API kaudu avaldatud skeeme.
begin;
set local search_path = '';

create schema if not exists academy_private;
revoke all on schema academy_private from public, anon, authenticated, service_role;

create table if not exists academy_private.progress (
  singleton boolean primary key default true check (singleton),
  pairing_sha256 bytea not null check (pg_catalog.octet_length(pairing_sha256) = 32),
  steps text[] not null default '{}' check (pg_catalog.cardinality(steps) <= 176),
  tests integer[] not null default '{-1,-1,-1,-1,-1,-1}' check (pg_catalog.cardinality(tests) = 6),
  last_slug text not null default '',
  last_ms bigint not null default 0 check (last_ms >= 0),
  check ((last_slug = '') = (last_ms = 0))
);
alter table academy_private.progress enable row level security;
revoke all on table academy_private.progress from public, anon, authenticated, service_role;

-- Korduskäivitus säilitab nii võtme kui ka õpitulemused.
do $setup$
declare
  fingerprint constant text := '__PAIRING_SHA256__';
begin
  if fingerprint collate "C" !~ '^[0-9a-f]{64}$' then
    raise exception 'Sisesta sidumisvõtme SHA-256 räsi.' using errcode = '22023';
  end if;
  insert into academy_private.progress (pairing_sha256)
    values (pg_catalog.decode(fingerprint, 'hex'))
    on conflict (singleton) do nothing;
  if not exists (
    select 1 from academy_private.progress
    where singleton and pairing_sha256 = pg_catalog.decode(fingerprint, 'hex')
  ) then
    raise exception 'Sidumisvõti on juba määratud. Olemasolev võti jääb kehtima.';
  end if;
end;
$setup$;

-- Sisendi võti on nähtav ainult funktsiooni kestel. Tabeli kontrollväärtust
-- ega kirje tunnust ei saa klient muuta. Funktsioon ei päri omaniku õigusi.
grant usage on schema academy_private to anon;
grant select (singleton, steps, tests, last_slug, last_ms),
      update (steps, tests, last_slug, last_ms)
  on academy_private.progress to anon;
drop policy if exists academy_read on academy_private.progress;
drop policy if exists academy_merge on academy_private.progress;
create policy academy_read on academy_private.progress for select to anon
  using (pairing_sha256 = pg_catalog.sha256(pg_catalog.convert_to(
    nullif((select pg_catalog.current_setting('academy.request_key', true)), ''), 'UTF8')));
create policy academy_merge on academy_private.progress for update to anon
  using (pairing_sha256 = pg_catalog.sha256(pg_catalog.convert_to(
    nullif((select pg_catalog.current_setting('academy.request_key', true)), ''), 'UTF8')))
  with check (pairing_sha256 = pg_catalog.sha256(pg_catalog.convert_to(
    nullif((select pg_catalog.current_setting('academy.request_key', true)), ''), 'UTF8')));

create or replace function public.academy_sync(
  p_key text, p_steps text[], p_tests integer[], p_last text, p_at bigint
) returns jsonb
language plpgsql
volatile security invoker
set search_path = ''
as $sync$
declare
  progress_row record;
  step_pattern constant text :=
    '^((alused|andmed|klient|mikro|arvestus|pakkumine|turud|mootmine|turundus|makro|rahandus|finants|avalik|maailm|strateegia)-[1-4]|seminar-([1-9]|1[0-9]|20)|econ-[1-8])-[cq]$';
  now_ms constant bigint := pg_catalog.floor(extract(epoch from pg_catalog.statement_timestamp()) * 1000)::bigint;
begin
  -- 24 juhuslikku baiti annavad 32 base64url-märki. Vale võti ei lukusta rida.
  if current_user <> 'anon' or not pg_catalog.row_security_active('academy_private.progress'::regclass) then
    raise sqlstate 'PT403' using message = 'Kontrolli andmebaasi juurdepääsu.';
  end if;
  if p_key is null or pg_catalog.octet_length(p_key) <> 32 or p_key collate "C" !~ '^[A-Za-z0-9_-]{32}$' then
    raise sqlstate 'PT403' using message = 'Sidumisvõti ei kehti.';
  end if;
  -- Kahe seadme samaaegse kirjutuse korral liidab teine oma tulemused esimese omadega.
  perform pg_catalog.set_config('academy.request_key', p_key, true);
  select s.steps, s.tests, s.last_slug, s.last_ms into progress_row
  from academy_private.progress as s
  where s.singleton
  for update;
  if not found then
    raise sqlstate 'PT403' using message = 'Sidumisvõti ei kehti.';
  end if;

  if p_steps is null or pg_catalog.cardinality(p_steps) > 176
     or (pg_catalog.cardinality(p_steps) > 0 and
         (pg_catalog.array_ndims(p_steps) <> 1 or pg_catalog.array_lower(p_steps, 1) <> 1))
     or p_tests is null or pg_catalog.cardinality(p_tests) <> 6
     or pg_catalog.array_ndims(p_tests) <> 1 or pg_catalog.array_lower(p_tests, 1) <> 1 then
    raise exception 'Vigane tulemuste loend.' using errcode = '22023';
  end if;
  if exists (
    select 1 from pg_catalog.unnest(p_steps) as u(step)
    where step is null or pg_catalog.octet_length(step) > 14 or step collate "C" !~ step_pattern
  ) then
    raise exception 'Tundmatu ülesanne.' using errcode = '22023';
  end if;

  -- Varasemal õpiedul võib ajamärge puududa. Seadme kell võib olla kuni viis minutit ees.
  if p_last is null or pg_catalog.octet_length(p_last) > 12
     or p_at is null or p_at < 0 or p_at > now_ms + 300000
     or (p_at = 0) <> (p_last = '')
     or (p_last <> '' and not (p_steps && array[p_last || '-q', p_last || '-c'])) then
    raise exception 'Vigane viimase õppetüki tunnus või aeg.' using errcode = '22023';
  end if;

  for i in 1..6 loop
    if p_tests[i] is null or p_tests[i] < -1 or p_tests[i] > (case when i = 6 then 8 else 4 end) then
      raise exception 'Vigane kontrolltöö või eksami tulemus.' using errcode = '22023';
    end if;
    progress_row.tests[i] := greatest(progress_row.tests[i], p_tests[i]);
  end loop;
  progress_row.steps := array(
    select distinct step collate "C"
    from pg_catalog.unnest(progress_row.steps || p_steps) as u(step)
    order by 1
  );
  -- Sama millisekundi korral valivad kõik seadmed sama tunnuse.
  if (p_at, p_last collate "C") > (progress_row.last_ms, progress_row.last_slug collate "C") then
    progress_row.last_ms := p_at;
    progress_row.last_slug := p_last;
  end if;

  update academy_private.progress as s
  set steps = progress_row.steps, tests = progress_row.tests,
      last_slug = progress_row.last_slug, last_ms = progress_row.last_ms
  where s.singleton and (s.steps, s.tests, s.last_slug, s.last_ms)
    is distinct from (progress_row.steps, progress_row.tests, progress_row.last_slug, progress_row.last_ms);
  perform pg_catalog.set_config('academy.request_key', '', true);
  return pg_catalog.jsonb_build_object(
    'steps', progress_row.steps, 'tests', progress_row.tests,
    'last', progress_row.last_slug, 'at', progress_row.last_ms
  );
end;
$sync$;

revoke all on function public.academy_sync(text, text[], integer[], text, bigint)
  from public, anon, authenticated, service_role;
grant execute on function public.academy_sync(text, text[], integer[], text, bigint) to anon;

-- Õpimapp kasutab õpiseisu olemasolevat sidumisvõtit ja reegleid.
-- Eeldus on setup.sql-iga loodud üherealine tabel ja selle RLS-poliitikad.
alter table academy_private.progress
  add column if not exists portfolio_version bigint not null default 0
    check (portfolio_version between 0 and 9007199254740991),
  add column if not exists portfolio_box text not null default ''
    check (pg_catalog.octet_length(portfolio_box) <= 8388608);

grant select (portfolio_version, portfolio_box),
      update (portfolio_version, portfolio_box)
  on academy_private.progress to anon;

create or replace function public.academy_portfolio(
  p_key text, p_since bigint, p_expected bigint, p_payload text
) returns jsonb
language plpgsql
volatile security invoker
set search_path = ''
as $portfolio$
declare
  revision bigint;
  envelope text;
  accepted boolean := false;
  max_version constant bigint := 9007199254740991;
begin
  if current_user <> 'anon' or not pg_catalog.row_security_active('academy_private.progress'::regclass) then
    raise sqlstate 'PT403' using message = 'Kontrolli andmebaasi juurdepääsu.';
  end if;
  if p_key is null or pg_catalog.octet_length(p_key) <> 32 or p_key collate "C" !~ '^[A-Za-z0-9_-]{32}$' then
    raise sqlstate 'PT403' using message = 'Sidumisvõti ei kehti.';
  end if;
  if p_since is null or p_since not between -1 and max_version
     or (p_expected is null) <> (p_payload is null)
     or p_expected not between 0 and max_version then
    raise exception 'Vigane õpimapi versioon või päring.' using errcode = '22023';
  end if;

  perform pg_catalog.set_config('academy.request_key', p_key, true);
  if p_expected is not null then
    -- v1, 12-baidine nonce ja krüptitud sisu koos autentimismärgendiga.
    -- Mõlemad binaarosad on base64url-kujul ja ilma täitemärkideta.
    if pg_catalog.octet_length(p_payload) not between 42 and 8388608
       or pg_catalog.octet_length(p_payload) % 4 = 1 then
      raise exception 'Õpimapi andmemaht või pikkus ei sobi.' using errcode = '22023';
    end if;
    if pg_catalog.left(p_payload, 20) collate "C" !~ '^v1[.][A-Za-z0-9_-]{16}[.]$'
       or pg_catalog.substr(p_payload, 21) collate "C" ~ '[^A-Za-z0-9_-]' then
      raise exception 'Õpimapi andmevorming ei sobi.' using errcode = '22023';
    end if;
    -- Versioonikontroll ja kirjutamine on üks jagamatu toiming.
    update academy_private.progress as p
       set portfolio_version = p.portfolio_version + 1,
           portfolio_box = p_payload
     where p.singleton and p.portfolio_version = p_expected and p.portfolio_version < max_version
     returning p.portfolio_version into revision;
    accepted := found;
  end if;

  if not accepted then
    -- Aegunud kirjutuse korral tagasta liitmiseks alati viimane koopia.
    -- Tavalisel lugemisel väldi muutumatu sisu allalaadimist.
    select p.portfolio_version,
           case when p_expected is not null or p.portfolio_version <> p_since then p.portfolio_box end
      into revision, envelope
      from academy_private.progress as p
     where p.singleton;
    if not found then
      raise sqlstate 'PT403' using message = 'Sidumisvõti ei kehti.';
    end if;
    if p_expected = max_version and revision = max_version then
      raise exception 'Õpimapi versioonide piir on täis.' using errcode = '22003';
    end if;
  end if;
  perform pg_catalog.set_config('academy.request_key', '', true);
  return pg_catalog.jsonb_build_object('version', revision, 'box', envelope, 'accepted', accepted);
end;
$portfolio$;

revoke all on function public.academy_portfolio(text, bigint, bigint, text)
  from public, anon, authenticated, service_role;
grant execute on function public.academy_portfolio(text, bigint, bigint, text) to anon;
notify pgrst, 'reload schema';
commit;
