// Kategorie-spezifische Felder. Ein Schema steuert Formular UND Detailansicht.
// type: text | number | select | checkbox | date
const general = [
  {
    key: "zustand",
    label: "Zustand",
    type: "select",
    options: ["Neu", "Wie neu", "Gut", "Gebraucht", "Defekt"],
  },
  { key: "marke", label: "Marke", type: "text" },
  { key: "groesse", label: "Größe", type: "text" },
  { key: "farbe", label: "Farbe", type: "text" },
  { key: "material", label: "Material", type: "text" },
];

export const FIELD_SCHEMAS = {
  general,
  free: general,
  auto: [
    { key: "marke", label: "Marke", type: "text", required: true },
    { key: "modell", label: "Modell", type: "text", required: true },
    {
      key: "baujahr",
      label: "Baujahr",
      type: "number",
      min: 1900,
      max: 2100,
      plain: true,
    },
    {
      key: "kilometerstand",
      label: "Kilometerstand",
      type: "number",
      min: 0,
      suffix: "km",
    },
    {
      key: "kraftstoff",
      label: "Kraftstoff",
      type: "select",
      options: [
        "Benzin",
        "Diesel",
        "Elektro",
        "Hybrid",
        "Autogas (LPG)",
        "Sonstige",
      ],
    },
    {
      key: "getriebe",
      label: "Getriebe",
      type: "select",
      options: ["Manuell", "Automatik"],
    },
    {
      key: "leistung_ps",
      label: "Leistung",
      type: "number",
      min: 0,
      suffix: "PS",
    },
    {
      key: "tuev_bis",
      label: "TÜV bis",
      type: "text",
      placeholder: "z. B. 09/2027",
    },
    { key: "unfallfrei", label: "Unfallfrei", type: "checkbox" },
  ],
  job: [
    {
      key: "job_typ",
      label: "Art der Stelle",
      type: "select",
      required: true,
      options: [
        "Vollzeit",
        "Teilzeit",
        "Minijob",
        "Werkstudent",
        "Praktikum",
        "Ausbildung",
      ],
    },
    {
      key: "gehalt",
      label: "Gehalt",
      type: "text",
      placeholder: "z. B. 15 € pro Stunde",
    },
    {
      key: "stunden",
      label: "Arbeitszeit",
      type: "number",
      min: 1,
      max: 60,
      suffix: "Std./Woche",
    },
    {
      key: "schicht",
      label: "Schicht",
      type: "select",
      options: ["Früh", "Spät", "Nacht", "Flexibel", "Wochenende"],
    },
    { key: "startdatum", label: "Startdatum", type: "date" },
  ],
  immobilien: [
    { key: "zimmer", label: "Zimmer", type: "number", min: 0.5, step: 0.5 },
    {
      key: "wohnflaeche",
      label: "Wohnfläche",
      type: "number",
      min: 1,
      suffix: "m²",
    },
    { key: "etage", label: "Etage", type: "text" },
    {
      key: "nebenkosten",
      label: "Nebenkosten",
      type: "number",
      min: 0,
      suffix: "€",
    },
    { key: "kaution", label: "Kaution", type: "number", min: 0, suffix: "€" },
    { key: "verfuegbar_ab", label: "Verfügbar ab", type: "date" },
    { key: "moebliert", label: "Möbliert", type: "checkbox" },
    {
      key: "haustiere",
      label: "Haustiere",
      type: "select",
      options: ["Nach Absprache", "Erlaubt", "Nicht erlaubt"],
    },
  ],
  service: [
    {
      key: "preisart",
      label: "Abrechnung",
      type: "select",
      options: ["Pro Stunde", "Pauschal", "Nach Absprache"],
    },
    {
      key: "einsatzgebiet",
      label: "Einsatzgebiet",
      type: "text",
      placeholder: "z. B. Raum Stuttgart",
    },
    {
      key: "erfahrung",
      label: "Erfahrung",
      type: "number",
      min: 0,
      suffix: "Jahre",
    },
  ],
};

// Wie sich Preis & Co. je nach Art verhalten
export const KIND_META = {
  general: { showPrice: true, priceLabel: "Preis", defaultPriceType: "fixed" },
  auto: {
    showPrice: true,
    priceLabel: "Preis",
    defaultPriceType: "negotiable",
  },
  immobilien: {
    showPrice: true,
    priceLabel: "Kaltmiete bzw. Kaufpreis",
    defaultPriceType: "fixed",
  },
  job: { showPrice: false, priceLabel: "", defaultPriceType: "none" },
  service: {
    showPrice: true,
    priceLabel: "Preis (optional)",
    defaultPriceType: "none",
  },
  free: { showPrice: false, priceLabel: "", defaultPriceType: "free" },
};

export const getSchema = (kind) => FIELD_SCHEMAS[kind] || FIELD_SCHEMAS.general;

export function formatFieldValue(field, value) {
  if (value === undefined || value === null || value === "" || value === false)
    return null;
  if (field.type === "checkbox") return "Ja";
  if (field.type === "date") {
    const d = new Date(value);
    return Number.isNaN(d.getTime())
      ? String(value)
      : d.toLocaleDateString("de-DE");
  }
  if (field.type === "number") {
    const n = field.plain
      ? String(value)
      : Number(value).toLocaleString("de-DE");
    return field.suffix ? `${n} ${field.suffix}` : n;
  }
  return String(value);
}
