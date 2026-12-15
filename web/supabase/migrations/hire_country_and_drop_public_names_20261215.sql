-- hire_country_and_drop_public_names_20261215.sql
--
-- Run after hire_name_display_and_private_names_20261215.sql.
-- Paste into Supabase -> SQL Editor and run. Safe to run more than once.
--
-- 1. country: ISO 3166-1 alpha-2 code ("US", "PT", "GB"...). Zipcodes and the
--    zipcode search only apply to US contractors; remote freelancers anywhere
--    can list themselves with their country.
-- 2. first_name / last_name come off the public profile. Signup and the
--    dashboard save them in hire_contractor_private (owner-only), and the public
--    row carries only display_name ("Jane D." or the company name). The public
--    table is readable with the publishable key, so the surname shouldn't be
--    there. Any names still only on the public row are copied first.

begin;

alter table public.hire_contractor_profiles
  add column if not exists country text not null default 'US';

alter table public.hire_contractor_profiles
  drop constraint if exists hire_contractor_profiles_country_check;
alter table public.hire_contractor_profiles
  add constraint hire_contractor_profiles_country_check
  check (country ~ '^[A-Z]{2}$');

-- Copy any names that only exist on the public row (no-op if the earlier
-- migration already did it; skipped if the columns are already gone).
do $$
begin
  if exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'hire_contractor_profiles' and column_name = 'first_name'
  ) then
    insert into public.hire_contractor_private (contractor_id)
    select p.id from public.hire_contractor_profiles p
    where (p.first_name is not null or p.last_name is not null)
      and not exists (select 1 from public.hire_contractor_private pr where pr.contractor_id = p.id);

    update public.hire_contractor_private pr
    set first_name = coalesce(pr.first_name, p.first_name),
        last_name  = coalesce(pr.last_name,  p.last_name)
    from public.hire_contractor_profiles p
    where pr.contractor_id = p.id;
  end if;
end $$;

alter table public.hire_contractor_profiles
  drop column if exists first_name,
  drop column if exists last_name;

commit;

notify pgrst, 'reload schema';
