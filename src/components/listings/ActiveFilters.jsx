import Icon from "../common/Icon";
import { getCategoryName } from "../../data/categories";

export default function ActiveFilters({ values, onChange }) {
  const chips = [];
  if (values.q) chips.push({ key: "q", label: `„${values.q}“` });
  if (values.kategorie)
    chips.push({ key: "kategorie", label: getCategoryName(values.kategorie) });
  if (values.ort) chips.push({ key: "ort", label: values.ort });
  if (values.min || values.max)
    chips.push({
      key: "preis",
      label: `${values.min || 0} € – ${values.max ? values.max + " €" : "offen"}`,
    });
  if (values.typ)
    chips.push({
      key: "typ",
      label: values.typ === "gesuch" ? "Gesuche" : "Angebote",
    });
  if (values.versand) chips.push({ key: "versand", label: "Versand möglich" });
  if (!chips.length) return null;
  const clear = (k) =>
    onChange(k === "preis" ? { min: "", max: "" } : { [k]: "" });
  return (
    <div className="achips">
      {chips.map((c) => (
        <button
          key={c.key}
          className="achip"
          onClick={() => clear(c.key)}
          aria-label={`Filter ${c.label} entfernen`}
        >
          {c.label} <Icon name="close" size={14} />
        </button>
      ))}
    </div>
  );
}
