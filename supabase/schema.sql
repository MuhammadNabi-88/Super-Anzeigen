-- =====================================================================
--  SuperAnzeigen – Datenbankschema für Supabase (PostgreSQL)
--  Ausführen: Supabase Dashboard -> SQL Editor -> New query -> alles einfügen -> Run
--  Sicher mehrfach ausführbar (create ... if not exists / or replace / drop policy if exists).
-- =====================================================================

create extension if not exists pg_trgm;   -- schnelle Textsuche (ILIKE) in Titel/Beschreibung

-- ---------------------------------------------------------------------
-- 1. KATEGORIEN  (Inhalt kommt aus src/data/categories.js -> npm run db:categories)
-- ---------------------------------------------------------------------
create table if not exists public.categories (
  slug         text primary key,
  name         text not null,
  parent_slug  text references public.categories(slug) on delete cascade,
  icon         text,
  sort_order   integer not null default 0
);

-- ---------------------------------------------------------------------
-- 2. PROFILE  (öffentlich: Anzeigename; privat: Name/Telefon in eigener Tabelle)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Nutzer',
  avatar_url   text,
  user_type    text not null default 'privat' check (user_type in ('privat','gewerblich')),
  is_admin     boolean not null default false,
  created_at   timestamptz not null default now()
);

create table if not exists public.profile_private (
  id          uuid primary key references public.profiles(id) on delete cascade,
  first_name  text,
  last_name   text,
  phone       text,
  updated_at  timestamptz not null default now()
);

-- Beim Registrieren (auch Google) automatisch Profil anlegen
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_first text := nullif(trim(coalesce(new.raw_user_meta_data->>'first_name', '')), '');
  v_last  text := nullif(trim(coalesce(new.raw_user_meta_data->>'last_name', '')), '');
  v_full  text := nullif(trim(coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', '')), '');
  v_name  text;
begin
  if v_first is not null then
    v_name := v_first || coalesce(' ' || left(v_last, 1) || '.', '');
  else
    v_name := coalesce(v_full, nullif(split_part(coalesce(new.email, ''), '@', 1), ''), 'Nutzer');
  end if;
  insert into public.profiles (id, display_name, avatar_url)
    values (new.id, v_name, new.raw_user_meta_data->>'avatar_url') on conflict (id) do nothing;
  insert into public.profile_private (id, first_name, last_name, phone)
    values (new.id, v_first, v_last, new.phone) on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Hilfsfunktion: ist der aktuelle Nutzer Admin?
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false)
$$;

-- ---------------------------------------------------------------------
-- 3. ANZEIGEN
-- ---------------------------------------------------------------------
create table if not exists public.listings (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.profiles(id) on delete cascade,
  category_slug text not null references public.categories(slug),
  title         text not null check (char_length(title) between 3 and 70),
  description   text not null check (char_length(description) between 10 and 4000),
  offer_type    text not null default 'angebot' check (offer_type in ('angebot','gesuch')),
  price         numeric(12,2) check (price is null or price >= 0),
  price_type    text not null default 'fixed' check (price_type in ('fixed','negotiable','free','none')),
  city          text not null,
  postal_code   text,
  attributes    jsonb not null default '{}'::jsonb,   -- kategorie-spezifische Felder (Marke, Baujahr, Zimmer, ...)
  shipping      boolean not null default false,
  contact_phone text,                                  -- nur gesetzt, wenn der Nutzer sie zeigen will
  status        text not null default 'active' check (status in ('active','reserved','paused','sold','deleted','blocked')),
  is_top        boolean not null default false,
  top_until     timestamptz,
  view_count    integer not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  expires_at    timestamptz not null default (now() + interval '90 days')
);

-- Falls die Tabelle schon ohne "reserved" existiert: Regel erneuern (mehrfach ausführbar)
alter table public.listings drop constraint if exists listings_status_check;
alter table public.listings add constraint listings_status_check
  check (status in ('active','reserved','paused','sold','deleted','blocked'));

create index if not exists listings_status_created_idx on public.listings (status, created_at desc);
create index if not exists listings_category_idx       on public.listings (category_slug);
create index if not exists listings_user_idx           on public.listings (user_id);
create index if not exists listings_city_trgm_idx      on public.listings using gin (city gin_trgm_ops);
create index if not exists listings_title_trgm_idx     on public.listings using gin (title gin_trgm_ops);
create index if not exists listings_desc_trgm_idx      on public.listings using gin (description gin_trgm_ops);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists listings_updated_at on public.listings;
create trigger listings_updated_at before update on public.listings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------
-- 4. BILDER (mehrere pro Anzeige; Dateien liegen im Storage-Bucket "listing-images")
-- ---------------------------------------------------------------------
create table if not exists public.listing_images (
  id           uuid primary key default gen_random_uuid(),
  listing_id   uuid not null references public.listings(id) on delete cascade,
  url          text not null,
  storage_path text not null,
  position     integer not null default 0,     -- 0 = Titelbild
  created_at   timestamptz not null default now()
);
create index if not exists listing_images_listing_idx on public.listing_images (listing_id, position);

-- ---------------------------------------------------------------------
-- 5. MERKLISTE
-- ---------------------------------------------------------------------
create table if not exists public.favorites (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, listing_id)
);

-- ---------------------------------------------------------------------
-- 6. NACHRICHTEN (Chat zwischen Käufer und Verkäufer, je Anzeige eine Unterhaltung)
-- ---------------------------------------------------------------------
create table if not exists public.conversations (
  id              uuid primary key default gen_random_uuid(),
  listing_id      uuid not null references public.listings(id) on delete cascade,
  buyer_id        uuid not null references public.profiles(id) on delete cascade,
  seller_id       uuid not null references public.profiles(id) on delete cascade,
  created_at      timestamptz not null default now(),
  last_message_at timestamptz not null default now(),
  unique (listing_id, buyer_id),
  check (buyer_id <> seller_id)
);
create index if not exists conversations_buyer_idx  on public.conversations (buyer_id);
create index if not exists conversations_seller_idx on public.conversations (seller_id);

create table if not exists public.messages (
  id              uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id       uuid not null references public.profiles(id) on delete cascade,
  body            text not null check (char_length(body) between 1 and 2000),
  created_at      timestamptz not null default now(),
  read_at         timestamptz
);
create index if not exists messages_conv_idx on public.messages (conversation_id, created_at);

create or replace function public.touch_conversation()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  update public.conversations set last_message_at = new.created_at where id = new.conversation_id;
  return new;
end $$;
drop trigger if exists messages_touch on public.messages;
create trigger messages_touch after insert on public.messages
  for each row execute function public.touch_conversation();

-- ---------------------------------------------------------------------
-- 7. MELDUNGEN (Anzeige melden)
-- ---------------------------------------------------------------------
create table if not exists public.reports (
  id          uuid primary key default gen_random_uuid(),
  listing_id  uuid references public.listings(id) on delete cascade,
  reporter_id uuid references public.profiles(id) on delete set null,
  reason      text not null,
  details     text,
  status      text not null default 'open' check (status in ('open','closed')),
  created_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 8. FUNKTIONEN (RPC)
-- ---------------------------------------------------------------------
-- Aufrufzähler: zählt einmal pro Aufruf (das Frontend ruft es einmal pro Besucher-Sitzung auf), Besitzer zählen nicht mit.
-- Gibt die aktuelle Anzahl zurück, damit die Seite sofort die genaue Zahl zeigt.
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

create or replace function public.mark_conversation_read(p_conversation uuid)
returns void language sql security definer set search_path = public as $$
  update public.messages m set read_at = now()
  where m.conversation_id = p_conversation and m.sender_id <> auth.uid() and m.read_at is null
    and exists (select 1 from public.conversations c where c.id = p_conversation and auth.uid() in (c.buyer_id, c.seller_id));
$$;

create or replace function public.admin_set_listing_status(p_listing uuid, p_status text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  update public.listings set status = p_status where id = p_listing;
end $$;

create or replace function public.admin_close_report(p_report uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  update public.reports set status = 'closed' where id = p_report;
end $$;

grant execute on function public.increment_view(uuid) to anon, authenticated;
grant execute on function public.listing_stats(uuid) to authenticated;
grant execute on function public.extend_listing(uuid) to authenticated;
grant execute on function public.mark_conversation_read(uuid) to authenticated;
grant execute on function public.admin_set_listing_status(uuid, text) to authenticated;
grant execute on function public.admin_close_report(uuid) to authenticated;

-- ---------------------------------------------------------------------
-- 9. SICHERHEIT: Row Level Security (jede Tabelle ist geschützt)
-- ---------------------------------------------------------------------
alter table public.categories      enable row level security;
alter table public.profiles        enable row level security;
alter table public.profile_private enable row level security;
alter table public.listings        enable row level security;
alter table public.listing_images  enable row level security;
alter table public.favorites       enable row level security;
alter table public.conversations   enable row level security;
alter table public.messages        enable row level security;
alter table public.reports         enable row level security;

-- Schreibrechte: nur angemeldete Nutzer und nur bestimmte Spalten (verhindert z. B. Selbst-Ernennung zum Admin oder TOP-Status)
revoke insert, update, delete on all tables in schema public from anon;
revoke insert, update on public.profiles, public.listings from authenticated;
grant update (display_name, avatar_url, user_type) on public.profiles to authenticated;
grant insert (id, user_id, category_slug, title, description, offer_type, price, price_type, city, postal_code, attributes, shipping, contact_phone, status)
  on public.listings to authenticated;
grant update (category_slug, title, description, offer_type, price, price_type, city, postal_code, attributes, shipping, contact_phone, status)
  on public.listings to authenticated;

-- categories: für alle lesbar
drop policy if exists "categories_read" on public.categories;
create policy "categories_read" on public.categories for select using (true);

-- profiles: Anzeigename ist öffentlich, ändern nur selbst
drop policy if exists "profiles_read" on public.profiles;
create policy "profiles_read" on public.profiles for select using (true);
drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- profile_private: nur der Besitzer
drop policy if exists "profile_private_own" on public.profile_private;
create policy "profile_private_own" on public.profile_private for all using (auth.uid() = id) with check (auth.uid() = id);

-- listings
drop policy if exists "listings_read" on public.listings;
create policy "listings_read" on public.listings for select using (
  (status in ('active','reserved') and expires_at > now()) or user_id = auth.uid() or public.is_admin()
);
drop policy if exists "listings_insert_own" on public.listings;
create policy "listings_insert_own" on public.listings for insert to authenticated
  with check (auth.uid() = user_id and status in ('active','paused'));
drop policy if exists "listings_update_own" on public.listings;
create policy "listings_update_own" on public.listings for update to authenticated
  using (auth.uid() = user_id and status <> 'blocked') with check (auth.uid() = user_id and status <> 'blocked');
drop policy if exists "listings_delete_own" on public.listings;
create policy "listings_delete_own" on public.listings for delete to authenticated using (auth.uid() = user_id or public.is_admin());

-- listing_images
drop policy if exists "images_read" on public.listing_images;
create policy "images_read" on public.listing_images for select using (true);
drop policy if exists "images_write_own" on public.listing_images;
create policy "images_write_own" on public.listing_images for all to authenticated
  using (exists (select 1 from public.listings l where l.id = listing_id and l.user_id = auth.uid()))
  with check (exists (select 1 from public.listings l where l.id = listing_id and l.user_id = auth.uid()));

-- favorites
drop policy if exists "favorites_own" on public.favorites;
create policy "favorites_own" on public.favorites for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- conversations / messages: nur die beiden Beteiligten
drop policy if exists "conversations_read" on public.conversations;
create policy "conversations_read" on public.conversations for select to authenticated using (auth.uid() in (buyer_id, seller_id));
drop policy if exists "conversations_insert" on public.conversations;
create policy "conversations_insert" on public.conversations for insert to authenticated
  with check (auth.uid() = buyer_id and seller_id = (select user_id from public.listings where id = listing_id));

drop policy if exists "messages_read" on public.messages;
create policy "messages_read" on public.messages for select to authenticated
  using (exists (select 1 from public.conversations c where c.id = conversation_id and auth.uid() in (c.buyer_id, c.seller_id)));
drop policy if exists "messages_insert" on public.messages;
create policy "messages_insert" on public.messages for insert to authenticated
  with check (sender_id = auth.uid() and exists (select 1 from public.conversations c where c.id = conversation_id and auth.uid() in (c.buyer_id, c.seller_id)));

-- reports: melden darf jeder Angemeldete, lesen nur Admins
drop policy if exists "reports_insert" on public.reports;
create policy "reports_insert" on public.reports for insert to authenticated with check (auth.uid() = reporter_id);
drop policy if exists "reports_admin_read" on public.reports;
create policy "reports_admin_read" on public.reports for select to authenticated using (public.is_admin());

-- ---------------------------------------------------------------------
-- 10. BILDER-SPEICHER (Storage)
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('listing-images', 'listing-images', true, 10485760, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

-- Jeder darf Bilder ansehen; hochladen/ändern/löschen nur im eigenen Ordner "<user-id>/..."
drop policy if exists "storage_images_read" on storage.objects;
create policy "storage_images_read" on storage.objects for select using (bucket_id in ('listing-images','avatars'));
drop policy if exists "storage_images_insert" on storage.objects;
create policy "storage_images_insert" on storage.objects for insert to authenticated
  with check (bucket_id in ('listing-images','avatars') and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "storage_images_update" on storage.objects;
create policy "storage_images_update" on storage.objects for update to authenticated
  using (bucket_id in ('listing-images','avatars') and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "storage_images_delete" on storage.objects;
create policy "storage_images_delete" on storage.objects for delete to authenticated
  using (bucket_id in ('listing-images','avatars') and (storage.foldername(name))[1] = auth.uid()::text);

-- ---------------------------------------------------------------------
-- 11. REALTIME (Chat live aktualisieren)
-- ---------------------------------------------------------------------
do $$ begin
  alter publication supabase_realtime add table public.messages;
exception when duplicate_object then null;
end $$;
do $$ begin  -- Aufrufzähler live aktualisieren
  alter publication supabase_realtime add table public.listings;
exception when duplicate_object then null;
end $$;

-- ---------------------------------------------------------------------
-- 12. KATEGORIEN EINTRAGEN (erzeugt aus src/data/categories.js)
-- ---------------------------------------------------------------------
insert into public.categories (slug, name, parent_slug, icon, sort_order) values
('immobilien', 'Immobilien', null, '🏠', 100),
('mietwohnungen', 'Mietwohnungen', 'immobilien', null, 101),
('eigentumswohnungen', 'Eigentumswohnungen', 'immobilien', null, 102),
('haeuser-mieten', 'Häuser zur Miete', 'immobilien', null, 103),
('haeuser-kaufen', 'Häuser zum Kauf', 'immobilien', null, 104),
('wg-zimmer', 'WG & Zimmer', 'immobilien', null, 105),
('ferienimmobilien', 'Ferien- & Auslandsimmobilien', 'immobilien', null, 106),
('grundstuecke', 'Grundstücke & Gärten', 'immobilien', null, 107),
('gewerbeimmobilien', 'Gewerbeimmobilien', 'immobilien', null, 108),
('haus-garten', 'Haus & Garten', null, '🛋️', 200),
('moebel', 'Möbel & Wohnen', 'haus-garten', null, 201),
('haushaltsgeraete', 'Haushaltsgeräte', 'haus-garten', null, 202),
('kueche-esszimmer', 'Küche & Esszimmer', 'haus-garten', null, 203),
('garten-pflanzen', 'Garten & Pflanzen', 'haus-garten', null, 204),
('heimwerken', 'Heimwerken', 'haus-garten', null, 205),
('dekoration', 'Dekoration', 'haus-garten', null, 206),
('badezimmer', 'Badezimmer', 'haus-garten', null, 207),
('auto-rad-boot', 'Auto, Rad & Boot', null, '🚗', 300),
('autos', 'Autos', 'auto-rad-boot', null, 301),
('motorraeder-roller', 'Motorräder & Roller', 'auto-rad-boot', null, 302),
('wohnmobile-wohnwagen', 'Wohnwagen & Wohnmobile', 'auto-rad-boot', null, 303),
('nutzfahrzeuge', 'Nutzfahrzeuge & Anhänger', 'auto-rad-boot', null, 304),
('fahrraeder', 'Fahrräder & Zubehör', 'auto-rad-boot', null, 305),
('autoteile-reifen', 'Autoteile & Reifen', 'auto-rad-boot', null, 306),
('boote-zubehoer', 'Boote & Zubehör', 'auto-rad-boot', null, 307),
('mode-beauty', 'Mode & Beauty', null, '👗', 400),
('damenbekleidung', 'Damenbekleidung', 'mode-beauty', null, 401),
('herrenbekleidung', 'Herrenbekleidung', 'mode-beauty', null, 402),
('schuhe', 'Schuhe', 'mode-beauty', null, 403),
('taschen-accessoires', 'Taschen & Accessoires', 'mode-beauty', null, 404),
('uhren-schmuck', 'Uhren & Schmuck', 'mode-beauty', null, 405),
('beauty-gesundheit', 'Beauty & Gesundheit', 'mode-beauty', null, 406),
('jobs', 'Jobs', null, '💼', 500),
('minijobs', 'Minijobs', 'jobs', null, 501),
('gastronomie-tourismus', 'Gastronomie & Tourismus', 'jobs', null, 502),
('verkauf-handel', 'Verkauf & Handel', 'jobs', null, 503),
('handwerk-produktion', 'Handwerk & Produktion', 'jobs', null, 504),
('buero-verwaltung', 'Büro & Verwaltung', 'jobs', null, 505),
('logistik-fahrer', 'Logistik & Fahrer', 'jobs', null, 506),
('pflege-soziales', 'Pflege & Soziales', 'jobs', null, 507),
('ausbildung-praktika', 'Ausbildung & Praktika', 'jobs', null, 508),
('sonstige-jobs', 'Weitere Jobs', 'jobs', null, 509),
('elektronik', 'Elektronik', null, '💻', 600),
('handy-telefon', 'Handy & Telefon', 'elektronik', null, 601),
('computer-zubehoer', 'Computer & Zubehör', 'elektronik', null, 602),
('tv-audio', 'TV, Video & Audio', 'elektronik', null, 603),
('konsolen-spiele', 'Konsolen & Spiele', 'elektronik', null, 604),
('foto-kamera', 'Foto & Kamera', 'elektronik', null, 605),
('elektronik-sonstiges', 'Weitere Elektronik', 'elektronik', null, 606),
('familie-kind-baby', 'Familie, Kind & Baby', null, '🧸', 700),
('kinderwagen-buggys', 'Kinderwagen & Buggys', 'familie-kind-baby', null, 701),
('spielzeug', 'Spielzeug', 'familie-kind-baby', null, 702),
('kinderbekleidung', 'Kinderbekleidung', 'familie-kind-baby', null, 703),
('babyausstattung', 'Babyausstattung', 'familie-kind-baby', null, 704),
('kinderzimmer', 'Kinderzimmer', 'familie-kind-baby', null, 705),
('haustiere', 'Haustiere', null, '🐾', 800),
('hunde', 'Hunde', 'haustiere', null, 801),
('katzen', 'Katzen', 'haustiere', null, 802),
('kleintiere', 'Kleintiere & Vögel', 'haustiere', null, 803),
('tierzubehoer', 'Tierzubehör', 'haustiere', null, 804),
('freizeit-hobby', 'Freizeit, Hobby & Nachbarschaft', null, '⚽', 900),
('sport-camping', 'Sport & Camping', 'freizeit-hobby', null, 901),
('sammeln', 'Sammeln & Antiquitäten', 'freizeit-hobby', null, 902),
('modellbau', 'Modellbau', 'freizeit-hobby', null, 903),
('nachbarschaftshilfe', 'Nachbarschaftshilfe', 'freizeit-hobby', null, 904),
('musik-filme-buecher', 'Musik, Filme & Bücher', null, '📚', 1000),
('buecher-zeitschriften', 'Bücher & Zeitschriften', 'musik-filme-buecher', null, 1001),
('musikinstrumente', 'Musikinstrumente', 'musik-filme-buecher', null, 1002),
('cds-vinyl', 'Musik & CDs', 'musik-filme-buecher', null, 1003),
('dvds-filme', 'Filme & DVDs', 'musik-filme-buecher', null, 1004),
('tickets', 'Eintrittskarten & Tickets', null, '🎟️', 1100),
('dienstleistungen', 'Dienstleistungen', null, '🛠️', 1200),
('haus-garten-service', 'Haus & Garten', 'dienstleistungen', null, 1201),
('umzug-transport', 'Umzug & Transport', 'dienstleistungen', null, 1202),
('reparatur-handwerk', 'Reparatur & Handwerk', 'dienstleistungen', null, 1203),
('betreuung-pflege', 'Kinder- & Seniorenbetreuung', 'dienstleistungen', null, 1204),
('sonstige-dienste', 'Weitere Dienstleistungen', 'dienstleistungen', null, 1205),
('unterricht-kurse', 'Unterricht & Kurse', null, '🎓', 1300),
('zu-verschenken', 'Zu verschenken & Tauschen', null, '🎁', 1400),
('verschenken', 'Zu verschenken', 'zu-verschenken', null, 1401),
('tauschen', 'Tauschen', 'zu-verschenken', null, 1402)
on conflict (slug) do update set name = excluded.name, parent_slug = excluded.parent_slug, icon = excluded.icon, sort_order = excluded.sort_order;


-- ---------------------------------------------------------------------
-- 13. DICH SELBST ZUM ADMIN MACHEN (nach deiner ersten Registrierung, E-Mail anpassen)
-- ---------------------------------------------------------------------
-- update public.profiles set is_admin = true where id = (select id from auth.users where email = 'DEINE@EMAIL.de');
