-- UPDATE 30.11.2026: Status "Reserviert". Nur nötig, wenn du schema.sql schon vorher ausgeführt hast.
-- Im Supabase SQL Editor einfügen und Run klicken (mehrfach ausführbar).

alter table public.listings drop constraint if exists listings_status_check;
alter table public.listings add constraint listings_status_check
  check (status in ('active','reserved','paused','sold','deleted','blocked'));

drop policy if exists "listings_read" on public.listings;
create policy "listings_read" on public.listings for select using (
  (status in ('active','reserved') and expires_at > now()) or user_id = auth.uid() or public.is_admin()
);

drop function if exists public.increment_view(uuid);
create or replace function public.increment_view(p_listing uuid)
returns integer language plpgsql security definer set search_path = public as $$
declare v integer;
begin
  update public.listings set view_count = view_count + 1
   where id = p_listing and status in ('active','reserved') and user_id is distinct from auth.uid()
   returning view_count into v;
  if v is null then
    select view_count into v from public.listings where id = p_listing;
  end if;
  return v;
end $$;
grant execute on function public.increment_view(uuid) to anon, authenticated;
