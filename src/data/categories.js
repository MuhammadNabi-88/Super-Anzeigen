// Kategorie-Baum. Die "slug"-Werte müssen mit der Tabelle "categories" in supabase/schema.sql übereinstimmen
// (neu erzeugen mit: npm run db:categories).
// "kind" bestimmt, welche Zusatzfelder das Formular zeigt (siehe data/fieldSchemas.js).
export const CATEGORIES = [
  {
    slug: "immobilien",
    name: "Immobilien",
    icon: "🏠",
    kind: "immobilien",
    children: [
      { slug: "mietwohnungen", name: "Mietwohnungen" },
      { slug: "eigentumswohnungen", name: "Eigentumswohnungen" },
      { slug: "haeuser-mieten", name: "Häuser zur Miete" },
      { slug: "haeuser-kaufen", name: "Häuser zum Kauf" },
      { slug: "wg-zimmer", name: "WG & Zimmer" },
      { slug: "ferienimmobilien", name: "Ferien- & Auslandsimmobilien" },
      { slug: "grundstuecke", name: "Grundstücke & Gärten" },
      { slug: "gewerbeimmobilien", name: "Gewerbeimmobilien" },
    ],
  },
  {
    slug: "haus-garten",
    name: "Haus & Garten",
    icon: "🛋️",
    kind: "general",
    children: [
      { slug: "moebel", name: "Möbel & Wohnen" },
      { slug: "haushaltsgeraete", name: "Haushaltsgeräte" },
      { slug: "kueche-esszimmer", name: "Küche & Esszimmer" },
      { slug: "garten-pflanzen", name: "Garten & Pflanzen" },
      { slug: "heimwerken", name: "Heimwerken" },
      { slug: "dekoration", name: "Dekoration" },
      { slug: "badezimmer", name: "Badezimmer" },
    ],
  },
  {
    slug: "auto-rad-boot",
    name: "Auto, Rad & Boot",
    icon: "🚗",
    kind: "general",
    children: [
      { slug: "autos", name: "Autos", kind: "auto" },
      { slug: "motorraeder-roller", name: "Motorräder & Roller", kind: "auto" },
      {
        slug: "wohnmobile-wohnwagen",
        name: "Wohnwagen & Wohnmobile",
        kind: "auto",
      },
      { slug: "nutzfahrzeuge", name: "Nutzfahrzeuge & Anhänger", kind: "auto" },
      { slug: "fahrraeder", name: "Fahrräder & Zubehör" },
      { slug: "autoteile-reifen", name: "Autoteile & Reifen" },
      { slug: "boote-zubehoer", name: "Boote & Zubehör" },
    ],
  },
  {
    slug: "mode-beauty",
    name: "Mode & Beauty",
    icon: "👗",
    kind: "general",
    children: [
      { slug: "damenbekleidung", name: "Damenbekleidung" },
      { slug: "herrenbekleidung", name: "Herrenbekleidung" },
      { slug: "schuhe", name: "Schuhe" },
      { slug: "taschen-accessoires", name: "Taschen & Accessoires" },
      { slug: "uhren-schmuck", name: "Uhren & Schmuck" },
      { slug: "beauty-gesundheit", name: "Beauty & Gesundheit" },
    ],
  },
  {
    slug: "jobs",
    name: "Jobs",
    icon: "💼",
    kind: "job",
    children: [
      { slug: "minijobs", name: "Minijobs" },
      { slug: "gastronomie-tourismus", name: "Gastronomie & Tourismus" },
      { slug: "verkauf-handel", name: "Verkauf & Handel" },
      { slug: "handwerk-produktion", name: "Handwerk & Produktion" },
      { slug: "buero-verwaltung", name: "Büro & Verwaltung" },
      { slug: "logistik-fahrer", name: "Logistik & Fahrer" },
      { slug: "pflege-soziales", name: "Pflege & Soziales" },
      { slug: "ausbildung-praktika", name: "Ausbildung & Praktika" },
      { slug: "sonstige-jobs", name: "Weitere Jobs" },
    ],
  },
  {
    slug: "elektronik",
    name: "Elektronik",
    icon: "💻",
    kind: "general",
    children: [
      { slug: "handy-telefon", name: "Handy & Telefon" },
      { slug: "computer-zubehoer", name: "Computer & Zubehör" },
      { slug: "tv-audio", name: "TV, Video & Audio" },
      { slug: "konsolen-spiele", name: "Konsolen & Spiele" },
      { slug: "foto-kamera", name: "Foto & Kamera" },
      { slug: "elektronik-sonstiges", name: "Weitere Elektronik" },
    ],
  },
  {
    slug: "familie-kind-baby",
    name: "Familie, Kind & Baby",
    icon: "🧸",
    kind: "general",
    children: [
      { slug: "kinderwagen-buggys", name: "Kinderwagen & Buggys" },
      { slug: "spielzeug", name: "Spielzeug" },
      { slug: "kinderbekleidung", name: "Kinderbekleidung" },
      { slug: "babyausstattung", name: "Babyausstattung" },
      { slug: "kinderzimmer", name: "Kinderzimmer" },
    ],
  },
  {
    slug: "haustiere",
    name: "Haustiere",
    icon: "🐾",
    kind: "general",
    children: [
      { slug: "hunde", name: "Hunde" },
      { slug: "katzen", name: "Katzen" },
      { slug: "kleintiere", name: "Kleintiere & Vögel" },
      { slug: "tierzubehoer", name: "Tierzubehör" },
    ],
  },
  {
    slug: "freizeit-hobby",
    name: "Freizeit, Hobby & Nachbarschaft",
    icon: "⚽",
    kind: "general",
    children: [
      { slug: "sport-camping", name: "Sport & Camping" },
      { slug: "sammeln", name: "Sammeln & Antiquitäten" },
      { slug: "modellbau", name: "Modellbau" },
      { slug: "nachbarschaftshilfe", name: "Nachbarschaftshilfe" },
    ],
  },
  {
    slug: "musik-filme-buecher",
    name: "Musik, Filme & Bücher",
    icon: "📚",
    kind: "general",
    children: [
      { slug: "buecher-zeitschriften", name: "Bücher & Zeitschriften" },
      { slug: "musikinstrumente", name: "Musikinstrumente" },
      { slug: "cds-vinyl", name: "Musik & CDs" },
      { slug: "dvds-filme", name: "Filme & DVDs" },
    ],
  },
  {
    slug: "tickets",
    name: "Eintrittskarten & Tickets",
    icon: "🎟️",
    kind: "general",
    children: [],
  },
  {
    slug: "dienstleistungen",
    name: "Dienstleistungen",
    icon: "🛠️",
    kind: "service",
    children: [
      { slug: "haus-garten-service", name: "Haus & Garten" },
      { slug: "umzug-transport", name: "Umzug & Transport" },
      { slug: "reparatur-handwerk", name: "Reparatur & Handwerk" },
      { slug: "betreuung-pflege", name: "Kinder- & Seniorenbetreuung" },
      { slug: "sonstige-dienste", name: "Weitere Dienstleistungen" },
    ],
  },
  {
    slug: "unterricht-kurse",
    name: "Unterricht & Kurse",
    icon: "🎓",
    kind: "service",
    children: [],
  },
  {
    slug: "zu-verschenken",
    name: "Zu verschenken & Tauschen",
    icon: "🎁",
    kind: "free",
    children: [
      { slug: "verschenken", name: "Zu verschenken" },
      { slug: "tauschen", name: "Tauschen" },
    ],
  },
];

// ---------- Hilfsfunktionen ----------
const index = new Map();
for (const top of CATEGORIES) {
  index.set(top.slug, { category: top, parent: null, kind: top.kind });
  for (const child of top.children || []) {
    index.set(child.slug, {
      category: child,
      parent: top,
      kind: child.kind || top.kind,
    });
  }
}

export const findCategory = (slug) => index.get(slug) || null;
export const getKind = (slug) => index.get(slug)?.kind || "general";
export const getCategoryName = (slug) => index.get(slug)?.category.name || "";

// Alle Kategorien, die beim Filtern mitgemeint sind (Oberkategorie -> alle Unterkategorien)
export function getDescendantSlugs(slug) {
  const entry = index.get(slug);
  if (!entry) return [slug];
  return [slug, ...(entry.category.children || []).map((c) => c.slug)];
}

// Für Breadcrumbs: [Oberkategorie, Unterkategorie]
export function getCategoryPath(slug) {
  const entry = index.get(slug);
  if (!entry) return [];
  return entry.parent ? [entry.parent, entry.category] : [entry.category];
}

// Eine Anzeige muss in einer "Blatt"-Kategorie liegen (Unterkategorie oder Oberkategorie ohne Kinder)
export const isLeaf = (slug) => {
  const e = index.get(slug);
  return Boolean(e) && (e.category.children?.length || 0) === 0;
};
