-- EINSATZ.LOG 1.8: development prototype for a fresh Supabase project.
-- NOT applied or integration-tested. Do not execute against production data.
-- Auth provider owns passwords, sessions, email verification and recovery.
begin;
create table public.einsatzlog_records (
  owner_id uuid not null references auth.users(id) on delete cascade,
  collection text not null check (collection in (
    'incidents','duties','templates','todos','procurement','payouts','keywords',
    'dutyCategories','courses','qualifications','clothing','meals','preferences',
    'awards','competitions','judging','incidentRoles','vehicles','publicPosts',
    'publicIdeas','publicTemplates','publicPlatforms','publicEvents','customKinds',
    'manualEvents','yearGoals','jfTraining','trash'
  )),
  record_id text not null check (length(record_id) between 1 and 512),
  revision bigint not null check (revision between 1 and 9007199254740991),
  deleted boolean not null default false,
  payload jsonb,
  updated_at timestamptz not null default now(),
  primary key (owner_id, collection, record_id),
  check ((deleted and payload is null) or
    (not deleted and payload is not null and jsonb_typeof(payload) = 'object'
      and payload ? 'id' and jsonb_typeof(payload->'id') = 'string' and payload->>'id' = record_id))
);
create index einsatzlog_records_owner_updated on public.einsatzlog_records(owner_id,updated_at,collection,record_id);
-- Tombstones are retained for offline devices. A missing row is NOT a deletion.
-- Receipts allow a lost network response to be retried without another write.
create table public.einsatzlog_mutations (
  owner_id uuid not null references auth.users(id) on delete cascade,
  mutation_id uuid not null,
  request jsonb not null,
  response jsonb not null,
  created_at timestamptz not null default now(),
  primary key (owner_id, mutation_id)
);
alter table public.einsatzlog_records enable row level security;
alter table public.einsatzlog_mutations enable row level security;
revoke all on public.einsatzlog_records from public, anon, authenticated;
revoke all on public.einsatzlog_mutations from public, anon, authenticated;
grant select on public.einsatzlog_records to authenticated;
create policy einsatzlog_read_own on public.einsatzlog_records
 for select to authenticated using ((select auth.uid()) = owner_id);
-- Receipts have no client policies and no direct grants.
-- All writes go through the authenticated compare-and-swap function below.
create function public.einsatzlog_apply_mutation(
  p_mutation_id uuid,
  p_collection text,
  p_record_id text,
  p_expected_revision bigint,
  p_deleted boolean,
  p_payload jsonb
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_owner uuid := auth.uid();
  v_request jsonb;
  v_previous_request jsonb;
  v_response jsonb;
  v_row public.einsatzlog_records%rowtype;
  v_exists boolean;
begin
  if v_owner is null then raise exception 'Authentication required' using errcode = '42501'; end if;
  if p_mutation_id is null or p_record_id is null or length(p_record_id) not between 1 and 512
     or p_expected_revision is null or p_expected_revision not between 0 and 9007199254740990
     or p_deleted is null or p_collection is null or p_collection not in (
       'incidents','duties','templates','todos','procurement','payouts','keywords',
       'dutyCategories','courses','qualifications','clothing','meals','preferences',
       'awards','competitions','judging','incidentRoles','vehicles','publicPosts',
       'publicIdeas','publicTemplates','publicPlatforms','publicEvents','customKinds',
       'manualEvents','yearGoals','jfTraining','trash') then
    raise exception 'Invalid mutation' using errcode = '22023';
  end if;
  if p_deleted then
    if p_payload is not null then raise exception 'Deletion requires null payload' using errcode = '22023'; end if;
    if p_expected_revision = 0 then raise exception 'Cannot delete a record without a baseline' using errcode = '22023'; end if;
  elsif p_payload is null or jsonb_typeof(p_payload) is distinct from 'object'
        or jsonb_typeof(p_payload->'id') is distinct from 'string'
        or p_payload->>'id' is distinct from p_record_id
        or octet_length(p_payload::text) > 524288 then
    raise exception 'Invalid record payload' using errcode = '22023';
  end if;
  v_request := jsonb_build_object('collection',p_collection,'record_id',p_record_id,
    'expected_revision',p_expected_revision,'deleted',p_deleted,'payload',p_payload);
  -- Serialize writes per authenticated account (including retries); no client owner argument.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_owner::text,0));
  select request,response into v_previous_request,v_response from public.einsatzlog_mutations
    where owner_id=v_owner and mutation_id=p_mutation_id;
  if found then
    if v_previous_request is distinct from v_request then
      raise exception 'Mutation ID reused with different content' using errcode='22023';
    end if;
    return v_response;
  end if;
  select * into v_row from public.einsatzlog_records
    where owner_id=v_owner and collection=p_collection and record_id=p_record_id for update;
  v_exists := found;
  if (v_exists and v_row.revision <> p_expected_revision) or (not v_exists and p_expected_revision <> 0) then
    v_response := jsonb_build_object('status','conflict','record',case when v_exists then to_jsonb(v_row) - 'owner_id' else null end);
  else
    if not v_exists then
      insert into public.einsatzlog_records(owner_id,collection,record_id,revision,deleted,payload)
        values(v_owner,p_collection,p_record_id,1,p_deleted,p_payload) returning * into v_row;
    else
      update public.einsatzlog_records set revision=revision+1, deleted=p_deleted, payload=p_payload,updated_at=clock_timestamp()
        where owner_id=v_owner and collection=p_collection and record_id=p_record_id returning * into v_row;
    end if;
    v_response := jsonb_build_object('status','applied','record',to_jsonb(v_row) - 'owner_id');
  end if;
  insert into public.einsatzlog_mutations(owner_id,mutation_id,request,response)
    values(v_owner,p_mutation_id,v_request,v_response);
  return v_response;
end;
$$;
revoke all on function public.einsatzlog_apply_mutation(uuid,text,text,bigint,boolean,jsonb) from public, anon, authenticated;
grant execute on function public.einsatzlog_apply_mutation(uuid,text,text,bigint,boolean,jsonb) to authenticated;
commit;
