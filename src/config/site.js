// Zentrale Einstellungen. Hier ändern, nicht im Code verstreut.
export const SITE = {
  name: "SuperAnzeigen",
  domain: "superanzeigen.de", // an deine echte Domain anpassen
  tagline: "Kaufen & Verkaufen. Einfach super.",
  description: "Dein kostenloser Marktplatz für Deutschland.",
  supportEmail: "kontakt@superanzeigen.de",
  url: (import.meta.env.VITE_SITE_URL || "").replace(/\/$/, ""),
};

export const LIMITS = {
  maxImages: 10,
  maxImageMB: 15, // Original-Dateigröße vor der Verkleinerung
  imageMaxSide: 1600, // px, längste Seite nach Verkleinerung
  imageQuality: 0.82,
  titleMin: 3,
  titleMax: 70,
  descMin: 10,
  descMax: 4000,
  messageMax: 2000,
  pageSize: 24,
};

export const STORAGE_BUCKET = "listing-images";

// Hervorhebungen ("Mehr Sichtbarkeit"). Preise sind Beispielwerte. Solange BOOST_ENABLED false ist,
// zeigt die Seite "Bald verfügbar". Zum Aktivieren braucht es eine Zahlungsanbindung (z. B. Stripe).
export const BOOST_ENABLED = false;
export const BOOST_OPTIONS = [
  {
    id: "bump",
    emoji: "⬆️",
    name: "Hochschieben",
    text: "Deine Anzeige steht wieder ganz oben in der Liste.",
    price: "3,99 €",
    duration: "einmalig",
  },
  {
    id: "top",
    emoji: "⭐",
    name: "TOP-Anzeige",
    text: "Mit TOP-Siegel am Anfang der Suchergebnisse.",
    price: "14,99 €",
    duration: "7 Tage",
  },
  {
    id: "gallery",
    emoji: "🏆",
    name: "Startseiten-Galerie",
    text: "Zusätzlich auf der Startseite bei den TOP-Anzeigen.",
    price: "21,99 €",
    duration: "10 Tage",
  },
];
