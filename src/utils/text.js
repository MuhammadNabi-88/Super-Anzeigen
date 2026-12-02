// Vergleicht Texte ohne Groß-/Kleinschreibung und ohne Umlaut-Probleme (München = munchen = muenchen)
export const normalize = (s) =>
  (s ?? "")
    .toString()
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .trim();
