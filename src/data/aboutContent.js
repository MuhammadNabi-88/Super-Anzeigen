// Alle Texte der About-Seite an einem Ort – einfach hier ändern oder übersetzen.
import { SITE } from "../config/site";
import { FIELD_SCHEMAS } from "./fieldSchemas";

export const BRAND = SITE.name;

export const HERO = {
  title: "Kaufen und verkaufen. Einfach super.",
  text: `${BRAND} ist dein Marktplatz für Deutschland: kostenlos kaufen und verkaufen. Auto, Jobs, Immobilien, Möbel, Elektronik und vieles mehr, in deiner Stadt oder im ganzen Land.`,
};

export const STEPS = [
  {
    id: "browse",
    title: "Ohne Anmeldung stöbern",
    text: "Jeder kann die Seite öffnen und alle Anzeigen ansehen. Suche nach Titel, finde Anzeigen in deinem Ort oder in ganz Deutschland, filtere nach Kategorie und öffne eine Anzeige für alle Details.",
    note: "Kein Konto nötig",
  },
  {
    id: "account",
    title: "Kostenloses Konto erstellen",
    text: "Um eine Anzeige aufzugeben, brauchst du ein kostenloses Konto: Vorname, Nachname, Telefonnummer oder E-Mail und ein Passwort. Danach meldest du dich an.",
    note: "Kostenlos",
  },
  {
    id: "create",
    title: "Anzeige erstellen",
    text: "Klicke auf „Inserieren“ und wähle eine Kategorie. Das Formular zeigt automatisch nur die Felder, die dazu passen.",
    note: "Das Formular passt sich an",
  },
  {
    id: "detail",
    title: "Alle Details auf einen Blick",
    text: "Öffnest du eine Anzeige, siehst du genau die Angaben, die zur Kategorie gehören: bei einem Auto die Fahrzeugdaten, bei einem Job Arbeitszeit und Gehalt.",
  },
  {
    id: "contact",
    title: "Verkäufer kontaktieren",
    text: "Du siehst den Namen des Verkäufers und kannst ihm direkt eine Nachricht schreiben. Wenn der Verkäufer seine Nummer zeigt, kannst du ihn auch anrufen.",
  },
  {
    id: "manage",
    title: "Eigene Anzeigen verwalten",
    text: "Unter „Meine Anzeigen“ bearbeitest oder löschst du deine Anzeigen. Anzeigen anderer Nutzer kannst du nicht ändern.",
    note: "Nur deine eigenen",
  },
];

export const COMMON_FIELDS = [
  { label: "Titel", value: "Beispiel: Titel deiner Anzeige" },
  { label: "Preis", value: "Beispiel: 4.500 €" },
  { label: "Ort", value: "Beispiel: Reutlingen" },
];

// Die Felder kommen direkt aus data/fieldSchemas.js: Formular, Detailseite und diese Demo bleiben automatisch gleich.
const labels = (kind) => FIELD_SCHEMAS[kind].map((f) => f.label);
export const FORM_TABS = [
  {
    id: "auto",
    label: "Auto",
    icon: "🚗",
    hint: "Fahrzeug",
    fields: labels("auto"),
  },
  {
    id: "jobs",
    label: "Jobs",
    icon: "💼",
    hint: "Vollzeit, Teilzeit oder Minijob",
    fields: labels("job"),
  },
  {
    id: "immobilien",
    label: "Immobilien",
    icon: "🏠",
    hint: "Mietwohnung, Haus, WG-Zimmer und mehr",
    fields: labels("immobilien"),
  },
  {
    id: "verkauf",
    label: "Verkauf",
    icon: "🛋️",
    hint: "Möbel, Elektronik, Kleidung",
    fields: labels("general"),
  },
];

export const FACTS = [
  { title: "Kostenlos", text: "Konto und Anzeigen kosten dich nichts." },
  {
    title: "Stöbern ohne Login",
    text: "Anzeigen ansehen, suchen und filtern geht für alle.",
  },
  {
    title: "Nur du bearbeitest deine Anzeigen",
    text: "Niemand sonst kann sie ändern oder löschen.",
  },
];

export const FAQ = [
  {
    q: "Muss ich mich anmelden, um Anzeigen anzusehen?",
    a: "Nein. Du kannst alle Anzeigen ohne Konto ansehen, suchen und filtern. Ein Konto brauchst du nur, um selbst eine Anzeige aufzugeben.",
  },
  {
    q: "Wie finde ich Anzeigen in meiner Nähe?",
    a: "Gib in der Suche deinen Ort ein, zum Beispiel Berlin oder Konstanz. Du bekommst Vorschläge beim Tippen. Ohne Ort siehst du Anzeigen aus ganz Deutschland.",
  },
  {
    q: "Wie melde ich mich an?",
    a: "Mit deiner E-Mail-Adresse oder Telefonnummer und deinem Passwort. Wenn du lieber ein vorhandenes Google-Konto nutzt, geht das auch.",
  },
  {
    q: "Welche Kategorien gibt es?",
    a: "Unter anderem Auto, Jobs, Immobilien, Möbel, Elektronik, Mode, Tiere und Zu verschenken. Die komplette Liste siehst du oben in der Kategorie-Leiste.",
  },
  {
    q: "Kann ich meine Anzeige später ändern?",
    a: "Ja. Unter „Meine Anzeigen“ kannst du jede deiner Anzeigen bearbeiten oder löschen.",
  },
  {
    q: "Wie treffe ich einen Verkäufer sicher?",
    a: "Triff dich an einem öffentlichen Ort, prüfe die Ware vor dem Bezahlen und überweise nie Geld im Voraus an Unbekannte.",
  },
];

export const TECH = [
  {
    name: "React + Vite",
    role: "Die Oberfläche, schnell und auf jedem Gerät nutzbar",
  },
  { name: "Supabase", role: "Datenbank, Anmeldung und Speicher für Fotos" },
];

export const DEMO_AD = {
  category: "Auto, Rad & Boot",
  title: "VW Golf 7, 1.5 TSI, gepflegt",
  price: "12.500 €",
  city: "München",
  seller: "Anna K.",
  specs: [
    { label: "Baujahr", value: "2018" },
    { label: "Kilometerstand", value: "78.000 km" },
    { label: "Getriebe", value: "Schaltgetriebe" },
    { label: "TÜV bis", value: "09/2027" },
  ],
};

export const CHAT_DEMO = [
  { from: "buyer", who: "Du", text: "Hallo, ist der Golf noch da?" },
  {
    from: "seller",
    who: "Verkäuferin",
    text: "Ja. Besichtigung ist morgen um 17 Uhr in München möglich.",
  },
  {
    from: "seller",
    who: "Unbekannt",
    text: "Ich bin im Ausland. Überweise bitte vorab 500 € Kaution, dann schicke ich das Auto per Spedition.",
    flag: "Vorkasse verlangt",
  },
  {
    from: "seller",
    who: "Unbekannt",
    text: "Nenn mir kurz den Code, den du gerade per SMS bekommen hast.",
    flag: "Code abgefragt",
  },
];

export const SAFETY_TIPS = [
  "Zahle nie im Voraus. Bezahle erst, wenn du die Ware gesehen und geprüft hast.",
  "Triff dich an einem öffentlichen Ort, am besten tagsüber.",
  "Gib niemals Passwörter oder SMS-Codes weiter, auch nicht an angebliche Support-Mitarbeiter.",
  "Bleib im Chat auf SuperAnzeigen und klicke keine fremden Zahlungslinks.",
  "Wirkt etwas zu gut, um wahr zu sein? Melde die Anzeige über den Button „Melden“.",
];
