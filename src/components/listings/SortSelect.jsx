export const SORT_OPTIONS = [
  { value: "neu", label: "Neueste zuerst" },
  { value: "preis-auf", label: "Preis aufsteigend" },
  { value: "preis-ab", label: "Preis absteigend" },
];

export default function SortSelect({ value, onChange }) {
  return (
    <label className="sort">
      <span className="sr-only">Sortieren nach</span>
      <select
        className="select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
