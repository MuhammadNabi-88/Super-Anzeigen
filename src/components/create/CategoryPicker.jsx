import { useState } from "react";
import { CATEGORIES, findCategory } from "../../data/categories";

// Schritt 1: erst Oberkategorie, dann Unterkategorie. value = Slug der gewählten (Blatt-)Kategorie
export default function CategoryPicker({ value, onChange, error }) {
  const entry = findCategory(value);
  const [clicked, setClicked] = useState(null);
  const topSlug = entry ? (entry.parent || entry.category).slug : clicked;
  const top = CATEGORIES.find((c) => c.slug === topSlug);

  return (
    <div className="catpicker">
      <div
        className="catpicker__tops"
        role="radiogroup"
        aria-label="Oberkategorie"
      >
        {CATEGORIES.map((c) => (
          <button
            type="button"
            key={c.slug}
            role="radio"
            aria-checked={top?.slug === c.slug}
            className={`catpicker__top ${top?.slug === c.slug ? "is-active" : ""}`}
            onClick={() => {
              setClicked(c.slug);
              onChange(c.children.length ? "" : c.slug);
            }}
          >
            <span aria-hidden="true">{c.icon}</span> {c.name}
          </button>
        ))}
      </div>
      {top?.children.length > 0 && (
        <div
          className="catpicker__subs"
          role="radiogroup"
          aria-label="Unterkategorie"
        >
          <p className="muted small">Unterkategorie wählen:</p>
          {top.children.map((c) => (
            <button
              type="button"
              key={c.slug}
              role="radio"
              aria-checked={value === c.slug}
              className={`chip ${value === c.slug ? "is-active" : ""}`}
              onClick={() => onChange(c.slug)}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
