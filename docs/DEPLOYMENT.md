# SuperAnzeigen online stellen: Schritt für Schritt

Ergebnis am Ende: **https://deine-domain.de** läuft mit eigener Datenbank, Anmeldung und Foto-Upload. Kosten zum Start: 0 €. Du bezahlst nur die Domain (ca. 1 bis 2 € pro Monat).

Du brauchst kostenlose Konten bei: **Supabase** (Datenbank), **GitHub** (Code) und **Vercel** (Hosting). Auf deinem Computer: **Node.js 20 oder neuer** und **Git**.

---

## Teil A: Lokal starten und testen

### 1. Projekt vorbereiten
```bash
cd superanzeigen
npm install
cp .env.example .env       # Windows: copy .env.example .env
```

### 2. Supabase-Projekt anlegen
1. Auf **supabase.com** anmelden → **New project**.
2. Name `superanzeigen`, ein starkes Datenbank-Passwort (gut aufbewahren), Region **Europe (Frankfurt)** (wichtig für Datenschutz und Tempo).
3. 1 bis 2 Minuten warten, bis das Projekt bereit ist.

### 3. Datenbank einrichten (das fertige Schema)
1. Im Supabase-Dashboard links **SQL Editor** → **New query**.
2. Den kompletten Inhalt der Datei `supabase/schema.sql` einfügen → **Run**.
3. Prüfen: **Table Editor** zeigt `listings`, `listing_images`, `profiles`, `categories` usw.; **Storage** zeigt den Bucket `listing-images`.

Mehr dazu: `docs/DATABASE.md`.

### 4. Schlüssel in die `.env` eintragen
Supabase → **Project Settings → API**:
* **Project URL** → `VITE_SUPABASE_URL`
* **anon public key** → `VITE_SUPABASE_ANON_KEY`

Den **service_role key** niemals ins Projekt oder auf GitHub legen. Der `anon`-Schlüssel ist dafür gedacht, öffentlich zu sein; geschützt wird alles durch die Sicherheitsregeln aus dem Schema.

### 5. Anmeldung einrichten
Supabase → **Authentication**:
* **Providers → Email**: aktiviert lassen. „Confirm email“ an lassen (Nutzer bestätigen ihre E-Mail).
* **URL Configuration**: *Site URL* `http://localhost:5173`; unter *Redirect URLs* `http://localhost:5173/**` hinzufügen (später kommt deine echte Domain dazu).
* **Google (optional, wird als letzte Option angezeigt)**: In der *Google Cloud Console* → APIs & Dienste → Anmeldedaten → OAuth-Client-ID (Webanwendung) anlegen. Als „Autorisierte Weiterleitungs-URI“ die Adresse eintragen, die Supabase unter *Providers → Google* anzeigt (`https://<projekt>.supabase.co/auth/v1/callback`). Client-ID und Secret in Supabase einfügen.
* **Telefon-Anmeldung (optional)**: *Providers → Phone* braucht einen SMS-Anbieter (z. B. Twilio). Ohne ihn nutzen Kunden einfach die E-Mail.

### 6. Testen
```bash
npm run dev
```
Öffne http://localhost:5173 → Konto erstellen → E-Mail bestätigen → **Inserieren** → mehrere Fotos hochladen → veröffentlichen. Optional: `supabase/seed_demo.sql` im SQL Editor ausführen, um Demo-Anzeigen zu sehen.

Du willst Admin sein (Meldungen verwalten)? Im SQL Editor:
```sql
update public.profiles set is_admin = true where id = (select id from auth.users where email = 'DEINE@EMAIL.de');
```

---

## Teil B: Online stellen

### 7. Code auf GitHub legen
1. Auf github.com ein neues **privates** Repository `superanzeigen` anlegen (ohne README).
2. Im Projektordner:
```bash
git init
git add .
git commit -m "SuperAnzeigen"
git branch -M main
git remote add origin https://github.com/DEIN-NAME/superanzeigen.git
git push -u origin main
```
Die Datei `.env` wird dank `.gitignore` **nicht** hochgeladen.

### 8. Bei Vercel veröffentlichen
1. Auf **vercel.com** mit GitHub anmelden → **Add New → Project** → Repository `superanzeigen` importieren.
2. Framework: **Vite** (wird erkannt). Build `npm run build`, Output `dist`.
3. **Environment Variables** hinzufügen:
   * `VITE_SUPABASE_URL`
   * `VITE_SUPABASE_ANON_KEY`
   * `VITE_SITE_URL` = `https://deine-domain.de`
4. **Deploy**. Nach ca. 1 Minute läuft die Seite unter `https://superanzeigen-xyz.vercel.app`.

Die Datei `vercel.json` sorgt dafür, dass Links wie `/anzeige/123` auch beim Neuladen funktionieren.

### 9. Eigene Domain verbinden
1. Domain kaufen (z. B. bei IONOS, Namecheap, Strato) → `superanzeigen.de`.
2. Vercel → Projekt → **Settings → Domains** → Domain hinzufügen. Vercel zeigt die genauen DNS-Einträge an, in der Regel:
   * `A` Record für `@` → `76.76.21.21`
   * `CNAME` für `www` → `cname.vercel-dns.com`
3. Diese Einträge beim Domain-Anbieter eintragen. Nach einigen Minuten bis Stunden ist die Seite mit **HTTPS** erreichbar.

### 10. Nach dem Domain-Wechsel anpassen
* Supabase → Authentication → **URL Configuration**: *Site URL* auf `https://superanzeigen.de`, bei *Redirect URLs* `https://superanzeigen.de/**` ergänzen.
* Falls Google-Login genutzt wird: in der Google Cloud Console die Domain bei den autorisierten Ursprüngen ergänzen.
* In `src/config/site.js` `domain` und `supportEmail` prüfen.

### 11. Updates veröffentlichen
Änderungen im Code: `git add . && git commit -m "…" && git push`. Vercel veröffentlicht automatisch.

---

## Checkliste vor dem offiziellen Start

- [ ] **Impressum, Datenschutz, Nutzungsbedingungen** in `src/data/legalContent.js` mit echten Angaben füllen und rechtlich prüfen lassen (Impressumspflicht in Deutschland!).
- [ ] **E-Mail-Versand**: Supabase verschickt standardmäßig nur wenige Mails pro Stunde. Für den Livebetrieb unter *Authentication → SMTP Settings* einen eigenen Anbieter eintragen (z. B. Resend, Brevo) und die Mail-Vorlagen auf Deutsch anpassen.
- [ ] **Schriften**: Die Seite nutzt Systemschriften, es werden keine Daten an Google übertragen. Eine eigene Schrift bindest du datenschutzfreundlich selbst ein (`npm i @fontsource-variable/inter` und in `src/main.jsx` importieren).
- [ ] **Datenschutz-Verträge** (Auftragsverarbeitung) mit Supabase und Vercel abschließen; Supabase-Region Frankfurt nutzen.
- [ ] **Backups**: im Supabase Pro-Tarif täglich automatisch; sonst regelmäßig sichern.
- [ ] **Spam-Schutz**: Registrierung mit E-Mail-Bestätigung ist aktiv. Bei Missbrauch: *Authentication → Attack Protection* (CAPTCHA) aktivieren.
- [ ] **Kontingente**: Supabase Free: 500 MB Datenbank, 1 GB Bilder. Bei vielen Fotos früh auf Pro wechseln (ca. 25 $/Monat).
- [ ] Alles einmal auf Handy, Tablet und Desktop durchklicken.

## Wenn etwas nicht klappt

| Problem | Lösung |
|---|---|
| Gelbes Banner „Supabase ist noch nicht verbunden“ | `.env` ausfüllen und `npm run dev` neu starten. Auf Vercel die Variablen eintragen und neu deployen. |
| Weiße Seite | Browser-Konsole öffnen (F12) und Fehlermeldung lesen. |
| Keine Anzeigen sichtbar | Schema ausgeführt? In Supabase *Table Editor → listings* prüfen. |
| Foto-Upload schlägt fehl | Bucket `listing-images` vorhanden? Schema erneut ausführen (ist mehrfach ausführbar). |
| Anmeldung leitet auf „localhost“ | Site URL und Redirect URLs in Supabase auf die echte Domain stellen (Schritt 10). |
| Seite zeigt beim Neuladen „404“ | `vercel.json` muss im Projekt liegen. |
