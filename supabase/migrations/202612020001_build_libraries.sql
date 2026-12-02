-- Reference migration only. Not applied or deployed by this change.
-- Re-run roster seed updates when canonical character/form IDs change.
create table public.build_character_ids (id text primary key);
insert into public.build_character_ids(id) values
('aalto'),
('aemeath'),
('augusta'),
('baizhi'),
('brant'),
('buling'),
('calcharo'),
('camellya'),
('cantarella'),
('carlotta'),
('cartethyia'),
('changli'),
('chisa'),
('chixia'),
('ciaccona'),
('danjin'),
('denia'),
('encore'),
('galbrena'),
('hiyuki'),
('hsin'),
('iuno'),
('jianxin'),
('jingran'),
('jinhsi'),
('jiyan'),
('lily'),
('lingyang'),
('lucilla'),
('lucy'),
('lumi'),
('lupa'),
('luuk-herssen'),
('lynae'),
('mornye'),
('mortefi'),
('phoebe'),
('phrolova'),
('qingxiao'),
('qiuyuan'),
('rebecca'),
('roccia'),
('rover-f-aero'),
('rover-f-electro'),
('rover-f-havoc'),
('rover-f-spectro'),
('rover-m-aero'),
('rover-m-electro'),
('rover-m-havoc'),
('rover-m-spectro'),
('sanhua'),
('shorekeeper'),
('sigrika'),
('suisui'),
('suoming'),
('taoqi'),
('verina'),
('xiangli-yao'),
('yangyang'),
('yangyang-xuanling'),
('yinlin'),
('youhu'),
('yuanwu'),
('zani'),
('zhezhi');
revoke all on public.build_character_ids from public, anon, authenticated;

create table public.user_build_libraries (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  revision uuid not null,
  version bigint not null check (version > 0),
  document jsonb not null check (octet_length(document::text) <= 5242880),
  updated_at timestamptz not null default now(),
  constraint valid_document check (
    document->>'format' = '1' and document->>'revision' = revision::text
    and (document->>'version')::bigint = version
    and jsonb_typeof(document->'history') = 'array'
    and jsonb_array_length(document->'history') <= 5000
    and jsonb_typeof(document->'library'->'builds') = 'object'
  )
);
alter table public.user_build_libraries enable row level security;
alter table public.user_build_libraries force row level security;
revoke all on public.user_build_libraries from public, anon, authenticated;
grant select on public.user_build_libraries to authenticated;
create policy own_library_read on public.user_build_libraries for select to authenticated
  using ((select auth.uid()) = owner_id);

-- No browser INSERT/UPDATE grants. This RPC is the only authenticated write path.
-- SECURITY DEFINER is required for the restricted write, so ownership is checked
-- explicitly on EVERY query. There is deliberately no caller-supplied owner argument.
create function public.save_build_library(expected_revision uuid, next_document jsonb)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  caller uuid := auth.uid();
  prior_revision uuid;
  prior_version bigint;
  next_revision uuid;
  next_version bigint;
begin
  if caller is null then raise insufficient_privilege using message = 'Sign in required'; end if;
  if next_document is null or octet_length(next_document::text) > 5242880
    or next_document->>'format' is distinct from '1'
    or jsonb_typeof(next_document->'library'->'builds') is distinct from 'object'
    or jsonb_typeof(next_document->'history') is distinct from 'array'
  then raise check_violation using message = 'Invalid build document'; end if;
  if jsonb_array_length(next_document->'history') > 5000 then
    raise check_violation using message = 'History limit exceeded'; end if;
  if exists (select 1 from jsonb_object_keys(next_document->'library'->'builds') as item(id)
    where not exists (select 1 from public.build_character_ids as canonical where canonical.id = item.id)) then
    raise check_violation using message = 'Unknown character/form'; end if;
  if exists (select 1 from jsonb_array_elements(next_document->'history') as entry(value)
    where not exists (select 1 from public.build_character_ids as canonical where canonical.id = entry.value->>'characterId')
    or entry.value->>'buildId' is distinct from 'character:' || (entry.value->>'characterId')) then
    raise check_violation using message = 'Invalid history character/build ID'; end if;
  if exists (select 1 from jsonb_array_elements(next_document->'history') as entry(value)
    group by entry.value->>'characterId' having count(*) > 20) then
    raise check_violation using message = 'Too many revisions for one character'; end if;
  next_revision := (next_document->>'revision')::uuid;
  next_version := (next_document->>'version')::bigint;
  if next_revision is null or next_version is null or next_version <= 0 then
    raise check_violation using message = 'Missing revision'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(caller::text, 0));
  select revision, version into prior_revision, prior_version from public.user_build_libraries where owner_id = caller for update;
  if prior_revision is distinct from expected_revision then
    raise sqlstate 'PT409' using message = 'Revision conflict'; end if;
  if next_revision = prior_revision or next_version <= coalesce(prior_version, 0) then
    raise check_violation using message = 'Revision must advance'; end if;
  insert into public.user_build_libraries(owner_id, revision, version, document)
    values (caller, next_revision, next_version, next_document)
    on conflict (owner_id) do update set revision = excluded.revision,
      version = excluded.version, document = excluded.document, updated_at = now();
  return next_revision;
end;
$$;
revoke all on function public.save_build_library(uuid,jsonb) from public, anon;
grant execute on function public.save_build_library(uuid,jsonb) to authenticated;
