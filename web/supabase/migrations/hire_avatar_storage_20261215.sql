-- hire_avatar_storage_20261215.sql
--
-- Profile photo / logo uploads for contractors. Paste into Supabase -> SQL
-- Editor and run. Safe to run more than once.
--
-- Public bucket `hire-avatars` (photos show on public contractor cards).
-- Each contractor can only write inside a folder named after their auth user id:
--   hire-avatars/<auth.uid()>/avatar-<timestamp>.jpg
-- The dashboard resizes images in the browser before upload; the bucket also
-- caps size at 2 MB and accepts only common image types.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('hire-avatars', 'hire-avatars', true, 2097152,
        array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "hire avatars: owner insert" on storage.objects;
create policy "hire avatars: owner insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'hire-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "hire avatars: owner update" on storage.objects;
create policy "hire avatars: owner update" on storage.objects
  for update to authenticated
  using (bucket_id = 'hire-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "hire avatars: owner delete" on storage.objects;
create policy "hire avatars: owner delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'hire-avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- Listing own files (used to clean up old photos). Public URLs are served
-- without this because the bucket is public.
drop policy if exists "hire avatars: owner select" on storage.objects;
create policy "hire avatars: owner select" on storage.objects
  for select to authenticated
  using (bucket_id = 'hire-avatars' and (storage.foldername(name))[1] = auth.uid()::text);
