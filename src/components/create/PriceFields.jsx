import { KIND_META } from "../../data/fieldSchemas";
import Field from "../common/Field";

const TYPES = {
  general: [
    ["fixed", "Festpreis"],
    ["negotiable", "Verhandlungsbasis (VB)"],
    ["free", "Zu verschenken"],
  ],
  auto: [
    ["fixed", "Festpreis"],
    ["negotiable", "Verhandlungsbasis (VB)"],
  ],
  immobilien: [
    ["fixed", "Festpreis"],
    ["negotiable", "Verhandlungsbasis (VB)"],
  ],
  service: [
    ["none", "Nach Absprache"],
    ["fixed", "Festpreis"],
    ["negotiable", "Verhandlungsbasis (VB)"],
  ],
};

export default function PriceFields({
  kind,
  priceType,
  price,
  onChange,
  error,
}) {
  const meta = KIND_META[kind] || KIND_META.general;
  if (!meta.showPrice) {
    return (
      <p className="muted">
        {kind === "job"
          ? "Bei Jobanzeigen trägst du das Gehalt bei den Details ein."
          : "Diese Anzeige ist kostenlos. Kein Preis nötig."}
      </p>
    );
  }
  const types = TYPES[kind] || TYPES.general;
  return (
    <div className="stack">
      <div className="chips" role="radiogroup" aria-label="Preisart">
        {types.map(([v, l]) => (
          <button
            type="button"
            key={v}
            role="radio"
            aria-checked={priceType === v}
            className={`chip ${priceType === v ? "is-active" : ""}`}
            onClick={() => onChange({ price_type: v })}
          >
            {l}
          </button>
        ))}
      </div>
      {priceType !== "free" && priceType !== "none" && (
        <Field label={meta.priceLabel} required error={error}>
          {(id) => (
            <div className="input-suffix" style={{ maxWidth: 260 }}>
              <input
                id={id}
                className="input"
                inputMode="decimal"
                placeholder="0"
                value={price}
                onChange={(e) => onChange({ price: e.target.value })}
              />
              <span>€</span>
            </div>
          )}
        </Field>
      )}
    </div>
  );
}
