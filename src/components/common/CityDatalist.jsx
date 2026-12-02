import { STAEDTE } from "../../data/cities";

// Vorschlagsliste für Orte: große Städte + Orte aus vorhandenen Anzeigen
export default function CityDatalist({ id, extra = [] }) {
  const orte = [...new Set([...extra, ...STAEDTE].filter(Boolean))];
  return (
    <datalist id={id}>
      {orte.map((o) => (
        <option key={o} value={o} />
      ))}
    </datalist>
  );
}
