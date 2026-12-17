-- Run once in Supabase SQL Editor. Owner permissions are granted manually below.
create table public.profiles (id uuid primary key references auth.users(id) on delete cascade, is_owner boolean not null default false);
alter table public.profiles enable row level security;
create policy own_profile on public.profiles for select to authenticated using (id=auth.uid());
create function public.is_owner() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from profiles where id=auth.uid() and is_owner=true) $$;
revoke all on function public.is_owner() from public;
grant execute on function public.is_owner() to anon,authenticated;
create table public.site_documents (id text primary key check(id in ('draft','published')), content jsonb not null, version integer not null default 0, updated_at timestamptz not null default now());
create table public.content_revisions (id uuid primary key default gen_random_uuid(),content jsonb not null,version integer not null,note text not null,owner_id uuid references auth.users(id),created_at timestamptz not null default now());
create table public.media_assets (id uuid primary key default gen_random_uuid(),path text unique not null,name text not null,mime text not null,size bigint not null,owner_id uuid not null references auth.users(id),created_at timestamptz not null default now());
create table public.contact_messages (id uuid primary key default gen_random_uuid(),name text not null,email text not null,message text not null,fingerprint text not null,created_at timestamptz not null default now());
create index contact_fingerprint_time on public.contact_messages(fingerprint,created_at);
alter table public.site_documents enable row level security;
alter table public.content_revisions enable row level security;
alter table public.media_assets enable row level security;
alter table public.contact_messages enable row level security;
create policy published_or_owner on public.site_documents for select to anon,authenticated using (id='published' or public.is_owner());
create policy owner_revisions on public.content_revisions for select to authenticated using (public.is_owner());
create policy owner_media on public.media_assets for all to authenticated using (public.is_owner()) with check (public.is_owner() and owner_id=auth.uid());
create policy owner_messages on public.contact_messages for select to authenticated using (public.is_owner());
-- Documents and history may only be changed by the transactional functions below.
revoke all on public.site_documents,public.content_revisions,public.profiles,public.contact_messages from anon,authenticated;
grant select on public.site_documents to anon,authenticated;
grant select on public.content_revisions,public.profiles,public.contact_messages to authenticated;
grant select,insert,update,delete on public.media_assets to authenticated;
create function public.save_draft(document jsonb,expected_version integer) returns integer language plpgsql security definer set search_path=public as $$
declare current_version integer; next_version integer;
begin
 if not public.is_owner() then raise exception 'Owner authentication required'; end if;
 if octet_length(document::text)>2000000 or jsonb_typeof(document)<>'object' or not (document ?& array['settings','sections','projects','skills','experiences','articles']) then raise exception 'Invalid content document'; end if;
 select version into current_version from site_documents where id='draft' for update;
 if current_version is null or current_version<>expected_version then raise exception 'Draft changed in another session. Reload before saving.'; end if;
 next_version:=current_version+1;
 insert into content_revisions(content,version,note,owner_id) select content,version,'Draft snapshot',auth.uid() from site_documents where id='draft';
 update site_documents set content=document,version=next_version,updated_at=now() where id='draft';
 return next_version;
end $$;
create function public.publish_draft(expected_version integer) returns integer language plpgsql security definer set search_path=public as $$
declare draft_row site_documents; clean_document jsonb; next_version integer;
begin
 if not public.is_owner() then raise exception 'Owner authentication required'; end if;
 select * into draft_row from site_documents where id='draft' for update;
 if draft_row.version<>expected_version then raise exception 'Draft changed in another session. Reload before publishing.'; end if;
 perform 1 from site_documents where id='published' for update;
 clean_document:=jsonb_set(draft_row.content,'{articles}',coalesce((select jsonb_agg(article) from jsonb_array_elements(draft_row.content->'articles') article where article->>'published'='true'),'[]'::jsonb));
 insert into content_revisions(content,version,note,owner_id) select content,version,'Published version',auth.uid() from site_documents where id='published';
 update site_documents set content=clean_document,version=version+1,updated_at=now() where id='published' returning version into next_version;
 return next_version;
end $$;
create function public.discard_draft(expected_version integer) returns integer language plpgsql security definer set search_path=public as $$
declare current_version integer; result integer;
begin
 if not public.is_owner() then raise exception 'Owner authentication required'; end if;
 select version into current_version from site_documents where id='draft' for update;
 if current_version<>expected_version then raise exception 'Draft changed in another session. Reload first.'; end if;
 insert into content_revisions(content,version,note,owner_id) select content,version,'Before discard',auth.uid() from site_documents where id='draft';
 update site_documents set content=(select content from site_documents where id='published'),version=version+1,updated_at=now() where id='draft' returning version into result;
 return result;
end $$;
create function public.restore_revision(revision_id uuid,expected_version integer) returns integer language plpgsql security definer set search_path=public as $$
declare doc jsonb;
begin
 if not public.is_owner() then raise exception 'Owner authentication required'; end if;
 select content into doc from content_revisions where id=revision_id;
 if doc is null then raise exception 'Version not found'; end if;
 return public.save_draft(doc,expected_version);
end $$;
revoke all on function public.save_draft(jsonb,integer),public.publish_draft(integer),public.discard_draft(integer),public.restore_revision(uuid,integer) from public;
grant execute on function public.save_draft(jsonb,integer),public.publish_draft(integer),public.discard_draft(integer),public.restore_revision(uuid,integer) to authenticated;
-- Only the server service role can call contact submission. Serialize the rate check.
create function public.submit_contact(sender_name text,sender_email text,sender_message text,sender_fingerprint text) returns void language plpgsql security definer set search_path=public as $$
begin
 if length(sender_name) not between 2 and 100 or length(sender_email)>254 or sender_email not like '%@%.%' or length(sender_message) not between 20 and 5000 then raise exception 'Invalid message'; end if;
 perform pg_advisory_xact_lock(hashtext(sender_fingerprint));
 if exists(select 1 from contact_messages where fingerprint=sender_fingerprint and created_at>now()-interval '5 minutes') then raise exception 'Message rate limit exceeded'; end if;
 insert into contact_messages(name,email,message,fingerprint) values(sender_name,sender_email,sender_message,sender_fingerprint);
end $$;
revoke all on function public.submit_contact(text,text,text,text) from public,anon,authenticated;
grant execute on function public.submit_contact(text,text,text,text) to service_role;
-- Private bucket: owner uploads; anonymous reads only for published media references.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('portfolio-media','portfolio-media',false,20971520,array['image/jpeg','image/png','image/webp','application/pdf','video/mp4']);
create policy owner_storage_insert on storage.objects for insert to authenticated with check(bucket_id='portfolio-media' and public.is_owner() and (storage.foldername(name))[1]=auth.uid()::text);
create policy owner_storage_update on storage.objects for update to authenticated using(bucket_id='portfolio-media' and public.is_owner()) with check(bucket_id='portfolio-media' and public.is_owner());
create policy owner_storage_delete on storage.objects for delete to authenticated using(bucket_id='portfolio-media' and public.is_owner());
create policy published_storage_read on storage.objects for select to anon,authenticated using(bucket_id='portfolio-media' and (public.is_owner() or exists(select 1 from public.site_documents where id='published' and position(('/api/media/'||storage.objects.name) in content::text)>0)));
-- After creating a user in Authentication, grant owner access from SQL Editor:
-- insert into public.profiles(id,is_owner) values ('YOUR_AUTH_USER_UUID',true);
