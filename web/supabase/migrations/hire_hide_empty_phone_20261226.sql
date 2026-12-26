-- hire_hide_empty_phone_20261226.sql
--
-- Paste into Supabase -> SQL Editor and run. Safe to run more than once.
--
-- Signup used to save show_phone = true even when no number was entered, so the
-- public profile offered a "Show phone number" button that came back empty.
-- Signup and the dashboard now only turn it on when there is a number; this
-- corrects the profiles saved before that.

update public.hire_contractor_profiles p
set show_phone = false
where p.show_phone
  and not exists (
    select 1 from public.hire_contractor_private pr
    where pr.contractor_id = p.id and nullif(trim(pr.phone), '') is not null
  );

-- Verify (should return no rows):
--   select p.id, p.display_name
--   from public.hire_contractor_profiles p
--   left join public.hire_contractor_private pr on pr.contractor_id = p.id
--   where p.show_phone and nullif(trim(pr.phone), '') is null;
