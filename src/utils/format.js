const eur = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export function formatPrice(price, priceType) {
  if (priceType === "free") return "Zu verschenken";
  if (
    priceType === "none" ||
    price === null ||
    price === undefined ||
    price === ""
  )
    return "";
  const text = eur.format(Number(price));
  return priceType === "negotiable" ? `${text} VB` : text;
}

const two = (n) => String(n).padStart(2, "0");

export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const now = new Date();
  const time = `${two(d.getHours())}:${two(d.getMinutes())}`;
  const startOfDay = (x) =>
    new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diffDays = Math.round((startOfDay(now) - startOfDay(d)) / 86400000);
  if (diffDays === 0) return `Heute, ${time}`;
  if (diffDays === 1) return `Gestern, ${time}`;
  return d.toLocaleDateString("de-DE");
}

export const formatMemberSince = (iso) =>
  iso ? new Date(iso).toLocaleDateString("de-DE") : "";
export const shortId = (id) =>
  (id || "").replace(/-/g, "").slice(0, 10).toUpperCase();
export const initial = (name) => (name || "?").trim().charAt(0).toUpperCase();
