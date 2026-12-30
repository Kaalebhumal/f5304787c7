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
