-- UPDATE 30.11.2026: Aufrufzähler (genaue Zahl, live), Besitzer-Statistik, Verlängern.
-- Nur nötig, wenn du schema.sql schon vorher ausgeführt hast. Im Supabase SQL Editor einfügen und Run klicken.

-- Aufrufzähler: zählt einmal pro Aufruf (das Frontend ruft es einmal pro Besucher-Sitzung auf), Besitzer zählen nicht mit.
-- Gibt die aktuelle Anzahl zurück, damit die Seite sofort die genaue Zahl zeigt.
drop function if exists public.increment_view(uuid);
create or replace function public.increment_view(p_listing uuid)
returns integer language plpgsql security definer set search_path = public as $$
declare v integer;
begin
  update public.listings set view_count = view_count + 1
   where id = p_listing and status = 'active' and user_id is distinct from auth.uid()
   returning view_count into v;
  if v is null then
    select view_count into v from public.listings where id = p_listing;
  end if;
  return v;
end $$;

-- Statistik für den Besitzer (Aufrufe, Merkliste, Chats)
create or replace function public.listing_stats(p_listing uuid)
returns table (views integer, favorites bigint, conversations bigint)
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.listings where id = p_listing and (user_id = auth.uid() or public.is_admin())) then
    raise exception 'not allowed';
  end if;
  return query
    select l.view_count,
           (select count(*) from public.favorites f where f.listing_id = l.id),
           (select count(*) from public.conversations c where c.listing_id = l.id)
    from public.listings l where l.id = p_listing;
end $$;

-- Anzeige um 90 Tage verlängern (nur Besitzer)
create or replace function public.extend_listing(p_listing uuid)
returns timestamptz language plpgsql security definer set search_path = public as $$
declare v timestamptz;
begin
  update public.listings set expires_at = now() + interval '90 days'
   where id = p_listing and user_id = auth.uid() and status <> 'blocked'
   returning expires_at into v;
  if v is null then raise exception 'not allowed'; end if;
  return v;
end $$;

grant execute on function public.increment_view(uuid) to anon, authenticated;
grant execute on function public.listing_stats(uuid) to authenticated;
grant execute on function public.extend_listing(uuid) to authenticated;

do $$ begin
  alter publication supabase_realtime add table public.listings;
exception when duplicate_object then null;
end $$;
