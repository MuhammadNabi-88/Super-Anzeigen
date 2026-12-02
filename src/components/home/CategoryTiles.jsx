import { Link } from "../../router";
import { CATEGORIES } from "../../data/categories";

export default function CategoryTiles() {
  return (
    <section className="section">
      <div className="container">
        <h2>Stöbere nach Kategorien</h2>
        <ul className="ctiles">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link to={`/s?kategorie=${c.slug}`} className="ctile">
                <span className="ctile__icon" aria-hidden="true">
                  {c.icon}
                </span>
                <span className="ctile__name">{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
