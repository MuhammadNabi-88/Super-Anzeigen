import { CATEGORIES } from "../../data/categories";
import { HERO } from "../../data/aboutContent";

export default function AboutHero({ onBrowse, onCreate }) {
  return (
    <section className="about-hero" aria-labelledby="about-title">
      <div className="about-wrap">
        <h1 id="about-title" className="about-hero__title">
          {HERO.title}
        </h1>
        <p className="about-hero__text">{HERO.text}</p>
        <div className="about-hero__actions">
          <button
            type="button"
            className="about-btn about-btn--lime"
            onClick={onBrowse}
          >
            Anzeigen ansehen
          </button>
          <button
            type="button"
            className="about-btn about-btn--ghost"
            onClick={onCreate}
          >
            Anzeige erstellen
          </button>
        </div>
      </div>
      <div className="about-belt">
        <ul className="about-belt__list" aria-label="Kategorien">
          {CATEGORIES.map((k) => (
            <li key={k.slug} className="about-belt__item">
              <span aria-hidden="true">{k.icon}</span> {k.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
