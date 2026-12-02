<p align="center">
  <img src="public/logo.svg" width="120" alt="SuperAnzeigen Logo" />
</p>

<h1 align="center">SuperAnzeigen 🇩🇪</h1>

<p align="center">
  <b>Kostenloser Anzeigen-Marktplatz für Deutschland</b><br>
  Anzeigen wie bei Kleinanzeigen - einfach, schnell & kostenlos.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/CSS-Pure-1572B6?style=flat&logo=css3&logoColor=white" alt="CSS" />
  <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT" />
</p>

<p align="center">
  <img src="docs/screenshots/home.png" width="32%" alt="Startseite" />
  <img src="docs/screenshots/search.png" width="32%" alt="Suche" />
  <img src="docs/screenshots/detail.png" width="32%" alt="Detailseite" />
</p>

---

## ✨ Was ist SuperAnzeigen?

Ein moderner Marktplatz, auf dem jeder in Deutschland **kostenlos Anzeigen erstellen** kann - vom Fahrrad über Möbel bis zum Auto.

> Ohne Login ansehen · Mit Login verkaufen · Mit Chat sicher kommunizieren

## 🚀 Schnellstart

```bash
npm install
cp .env.example .env   # Supabase-Werte eintragen
npm run dev            # http://localhost:5173

    Was?                  Wo?
📦 Online       stellendocs/DEPLOYMENT.md
🗄️ Datenbank    erklärtdocs/DATABASE.md
🧱 Datenbank    Schemasupabase/schema.sql

🛠️ Tech Stack

Bereich               Technologie
Frontend              React + Vite
Datenbank & Auth      Supabase (Postgres, Auth, Storage)
Styling               Reines CSS, keine UI-Bibliothek
Router                Eigener kleiner Router (History API)


📁 Ordnerstruktur

supabase/   schema.sql + seed_demo.sql
docs/       DEPLOYMENT.md, DATABASE.md
public/     favicon.svg, logo.svg, robots.txt
src/
  ├── config/      site.js → Name, Domain, Limits
  ├── data/        categories.js, fieldSchemas.js, cities
  ├── lib/         supabaseClient.js
  ├── router/      eigener Router
  ├── context/     Auth, Toast, Merkliste
  ├── services/    alle DB-Zugriffe
  ├── hooks/       useAsync, usePageTitle...
  ├── utils/       Formatierung, Bilder, Auth-Helfer
  ├── components/  common · layout · listings · home · detail · create · auth
  ├── pages/       eine Datei pro Seite
  └── styles/      tokens.css, base.css, pages.css



  ✅ Funktionen
  
  🔍 Suche nach Stichwort, Kategorie, Ort / PLZ, Preis
  🖼️ Listen- & Rasteransicht
  👤 Konto mit E-Mail oder Telefon
  📝 Anzeige erstellen mit dynamischem Formular je Kategorie
  📸 Bis zu 10 Fotos - Drag & Drop, Reihenfolge, Titelbild, Auto-Verkleinerung
  🖥️ Bildergalerie mit Vollbild & Wischen
  ❤️ Merkliste
  💬 Chat zwischen Käufer & Verkäufer (live)
  📦 Meine Anzeigen - bearbeiten, pausieren, verkauft, löschen
  🚩 Melden + Admin-Seite
  📱 Responsive bis zur mobilen Tab-Leiste