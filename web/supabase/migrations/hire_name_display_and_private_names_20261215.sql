-- hire_name_display_and_private_names_20261215.sql
--
-- Fixes contractor signup ("Could not find the 'name_display' column of
-- 'hire_contractor_profiles' in the schema cache").
--
-- The live database never got migrations/20260918180000_names_private_and_display_preference.sql.
-- This is the safe version of it: it adds what the signup and dashboard code
-- expect and copies existing names across, but drops nothing.
--
--   hire_contractor_profiles.name_display  the Profile tab toggle:
--       'personal' -> display_name is first name + last initial ("Jane D.")
--       'business' -> display_name is the company name
--   hire_contractor_private.first_name / last_name  the full name, owner-only,
--       next to email and phone (the public table is readable with the
--       publishable key, so the surname shouldn't live there).
--
-- Safe to run more than once. Paste into Supabase -> SQL Editor and run.

begin;

-- 1. The toggle
alter table public.hire_contractor_profiles
  add column if not exists name_display text not null default 'personal';

alter table public.hire_contractor_profiles
  drop constraint if exists hire_contractor_profiles_name_display_check;

alter table public.hire_contractor_profiles
  add constraint hire_contractor_profiles_name_display_check
  check (name_display in ('business', 'personal'));

-- 2. Full name in the private table
alter table public.hire_contractor_private
  add column if not exists first_name text,
  add column if not exists last_name text;

-- 3. Copy existing names into the private table (only fills blanks)
update public.hire_contractor_private pr
set first_name = coalesce(pr.first_name, p.first_name),
    last_name  = coalesce(pr.last_name,  p.last_name)
from public.hire_contractor_profiles p
where pr.contractor_id = p.id
  and (p.first_name is not null or p.last_name is not null);

commit;

-- 4. Make the API see the new columns now
notify pgrst, 'reload schema';

-- ---------------------------------------------------------------------------
-- Not run here: removing first_name / last_name from the public table.
-- The code no longer reads or writes them. Once names show correctly in the
-- dashboard's Profile tab, check this returns 0:
--
--   select count(*) from public.hire_contractor_profiles p
--   left join public.hire_contractor_private pr on pr.contractor_id = p.id
--   where (p.first_name is not null or p.last_name is not null)
--     and (pr.contractor_id is null or (pr.first_name is null and pr.last_name is null));
--
-- then:
--
--   alter table public.hire_contractor_profiles drop column first_name, drop column last_name;
--   notify pgrst, 'reload schema';
