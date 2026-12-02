import { useEffect, useState } from "react";
import { CATEGORIES, findCategory } from "../../data/categories";
import CityDatalist from "../common/CityDatalist";

// values: { kategorie, ort, min, max, typ, versand }   onChange(patch)
export default function FilterPanel({ values, onChange }) {
  const [min, setMin] = useState(values.min || "");
  const [max, setMax] = useState(values.max || "");
  const [ort, setOrt] = useState(values.ort || "");
  useEffect(() => {
    setMin(values.min || "");
    setMax(values.max || "");
    setOrt(values.ort || "");
  }, [values.min, values.max, values.ort]);

  const active = findCategory(values.kategorie);
  const topSlug = active
    ? active.parent
      ? active.parent.slug
      : active.category.slug
    : null;
  const top = CATEGORIES.find((c) => c.slug === topSlug);

  const applyPrice = (e) => {
    e.preventDefault();
    onChange({ min, max });
  };
  const applyCity = (e) => {
    e.preventDefault();
    onChange({ ort });
  };

  return (
    <div className="filters">
      <section className="filters__block">
        <h3>Kategorien</h3>
        <ul className="filters__tree">
          <li>
            <button
              className={!values.kategorie ? "is-active" : ""}
              onClick={() => onChange({ kategorie: "" })}
            >
              Alle Kategorien
            </button>
          </li>
          {top ? (
            <>
              <li>
                <button
                  className={values.kategorie === top.slug ? "is-active" : ""}
                  onClick={() => onChange({ kategorie: top.slug })}
                >
                  {top.icon} {top.name}
                </button>
              </li>
              {top.children.map((c) => (
                <li key={c.slug} className="filters__child">
                  <button
                    className={values.kategorie === c.slug ? "is-active" : ""}
                    onClick={() => onChange({ kategorie: c.slug })}
                  >
                    {c.name}
                  </button>
                </li>
              ))}
            </>
          ) : (
            CATEGORIES.map((c) => (
              <li key={c.slug}>
                <button onClick={() => onChange({ kategorie: c.slug })}>
                  {c.icon} {c.name}
                </button>
              </li>
            ))
          )}
        </ul>
      </section>

      <form className="filters__block" onSubmit={applyCity}>
        <h3>Ort oder PLZ</h3>
        <div className="filters__pair">
          <input
            className="input"
            list="filter-orte"
            value={ort}
            onChange={(e) => setOrt(e.target.value)}
            placeholder="z. B. Hamburg"
            aria-label="Ort oder PLZ"
            autoComplete="off"
          />
          <button className="btn btn--secondary btn--sm">OK</button>
        </div>
        <CityDatalist id="filter-orte" />
      </form>

      <form className="filters__block" onSubmit={applyPrice}>
        <h3>Preis</h3>
        <div className="filters__pair">
          <input
            className="input"
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="von"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            aria-label="Preis von"
          />
          <input
            className="input"
            type="number"
            min="0"
            inputMode="numeric"
            placeholder="bis"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            aria-label="Preis bis"
          />
          <button className="btn btn--secondary btn--sm">OK</button>
        </div>
      </form>

      <section className="filters__block">
        <h3>Anzeigenart</h3>
        <div className="chips">
          {[
            ["", "Alle"],
            ["angebot", "Angebote"],
            ["gesuch", "Gesuche"],
          ].map(([v, l]) => (
            <button
              key={v}
              className={`chip ${(values.typ || "") === v ? "is-active" : ""}`}
              onClick={() => onChange({ typ: v })}
            >
              {l}
            </button>
          ))}
        </div>
        <label className="check filters__check">
          <input
            type="checkbox"
            checked={Boolean(values.versand)}
            onChange={(e) => onChange({ versand: e.target.checked ? "1" : "" })}
          />
          Versand möglich
        </label>
      </section>
    </div>
  );
}
