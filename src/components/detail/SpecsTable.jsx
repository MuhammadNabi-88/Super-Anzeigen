import { getKind } from "../../data/categories";
import { formatFieldValue, getSchema } from "../../data/fieldSchemas";

// Zeigt die kategorie-spezifischen Angaben (Auto: Marke, Baujahr … / Job: Art, Gehalt … / Immobilie: Zimmer …)
export default function SpecsTable({ listing }) {
  const schema = getSchema(getKind(listing.category_slug));
  const rows = schema
    .map((f) => ({
      label: f.label,
      value: formatFieldValue(f, listing.attributes?.[f.key]),
    }))
    .filter((r) => r.value);
  if (!rows.length) return null;
  return (
    <section className="card detail-block dbody__specs">
      <h2 className="detail-block__title">Details</h2>
      <dl className="specs">
        {rows.map((r) => (
          <div key={r.label} className="specs__row">
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
