# Datenbank von SuperAnzeigen

Datenbank: **PostgreSQL bei Supabase**. Das fertige Schema liegt in `supabase/schema.sql`: einmal im Supabase **SQL Editor** ausführen, fertig. Es legt Tabellen, Sicherheitsregeln (Row Level Security), Bilder-Speicher, Funktionen und alle Kategorien an.

## Tabellen im Überblick

```
auth.users (von Supabase)
   │ 1:1
   ├── profiles ──────────── öffentlich: Anzeigename, Nutzerart, Avatar
   ├── profile_private ───── privat: Vorname, Nachname, Telefon (nur der Besitzer sieht sie)
   │
   ├── listings ──┬── category_slug → categories (Kategorie-Baum)
   │   (Anzeigen) ├── listing_images (mehrere Bilder, position 0 = Titelbild)
   │              ├── favorites (Merkliste: Nutzer ↔ Anzeige)
   │              ├── reports (Meldungen)
   │              └── conversations ── messages (Chat Käufer ↔ Verkäufer)
```

| Tabelle | Wichtige Spalten | Zweck |
|---|---|---|
| `categories` | `slug` (Schlüssel), `name`, `parent_slug`, `icon`, `sort_order` | Oberkategorien und Unterkategorien |
| `profiles` | `id` (= Nutzer-ID), `display_name`, `user_type` (privat/gewerblich), `is_admin` | öffentliche Profildaten |
| `profile_private` | `first_name`, `last_name`, `phone` | private Daten |
| `listings` | `title`, `description`, `price`, `price_type` (fixed/negotiable/free/none), `offer_type` (angebot/gesuch), `city`, `postal_code`, `attributes` (JSON), `status`, `is_top`, `view_count`, `expires_at` | die Anzeigen |
| `listing_images` | `listing_id`, `url`, `storage_path`, `position` | Fotos einer Anzeige |
| `favorites` | `user_id`, `listing_id` | Merkliste |
| `conversations` | `listing_id`, `buyer_id`, `seller_id` | eine Unterhaltung je Anzeige und Käufer |
| `messages` | `conversation_id`, `sender_id`, `body`, `read_at` | Chatnachrichten |
| `reports` | `listing_id`, `reporter_id`, `reason`, `status` | gemeldete Anzeigen |

**Kategorie-spezifische Felder** (Auto: Marke, Baujahr, km … / Job: Art, Gehalt … / Immobilie: Zimmer, m² …) stehen als JSON in `listings.attributes`. So braucht eine neue Kategorie keine neue Tabelle: nur ein Eintrag in `src/data/fieldSchemas.js`.

**Status einer Anzeige:** `active` (online) · `reserved` (online, aber reserviert) · `paused` · `sold` · `deleted` · `blocked` (vom Admin gesperrt). Öffentlich sichtbar sind nur `active`- und `reserved`-Anzeigen, die noch nicht abgelaufen sind (90 Tage).

## Sicherheit (Row Level Security)

* Jeder darf aktive Anzeigen, Bilder, Profile (Anzeigename) und Kategorien **lesen**.
* **Schreiben** dürfen nur angemeldete Nutzer, und nur eigene Daten (`auth.uid() = user_id`).
* Chats sind nur für Käufer und Verkäufer sichtbar. Telefonnummer und echter Name sind **nicht** öffentlich.
* Nutzer können sich nicht selbst zum Admin machen und keinen TOP-Status setzen (Spalten-Rechte).
* Fotos: öffentlich lesbar, hochladen/löschen nur im eigenen Ordner `<user-id>/<anzeigen-id>/…`.

## Speicher (Storage)

Bucket `listing-images` (öffentlich, max. 10 MB je Datei, JPG/PNG/WebP). Das Frontend verkleinert Fotos vor dem Hochladen auf max. 1600 px (siehe `src/config/site.js`), das spart Speicher und lädt schnell.

## Typische Aufgaben

* **Neue Kategorie:** in `src/data/categories.js` eintragen → `npm run db:categories` → ausgegebenes SQL im SQL Editor ausführen.
* **Admin werden:** `update public.profiles set is_admin = true where id = (select id from auth.users where email = 'DEINE@EMAIL.de');`
* **TOP-Anzeige setzen:** `update public.listings set is_top = true, top_until = now() + interval '7 days' where id = '…';`
* **Demo-Daten:** `supabase/seed_demo.sql` (optional, nach der ersten Registrierung).
* **Backup:** Supabase → Database → Backups (tägliche Backups ab Pro-Tarif). Zusätzlich möglich: `pg_dump` mit der Connection-String aus den Projekteinstellungen.

## Aufrufzähler, Besitzer-Statistik, Verlängern

* `increment_view(listing)` zählt einen Aufruf und gibt die **genaue** Zahl zurück. Das Frontend ruft es einmal pro Besucher-Sitzung auf, Besitzer zählen nicht mit.
* `listing_stats(listing)` liefert dem Besitzer Aufrufe, Merklisten-Anzahl und Unterhaltungen.
* `extend_listing(listing)` verlängert die Anzeige um 90 Tage.
* Die Aufrufzahl aktualisiert sich live (Supabase Realtime auf der Tabelle `listings`).

Hast du `schema.sql` schon ausgeführt, genügt für diese Teile die kleine Datei `supabase/updates/2026-11-30_owner-panel.sql`.
