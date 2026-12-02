import { Link } from "../../router";
import { SITE } from "../../config/site";
import { CATEGORIES } from "../../data/categories";
import Logo from "../common/Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo light />
          <p>{SITE.tagline}</p>
          <p className="site-footer__small">
            Dein kostenloser Marktplatz für ganz Deutschland.
          </p>
        </div>
        <div>
          <h4>{SITE.name}</h4>
          <ul>
            <li>
              <Link to="/ueber-uns">So funktioniert’s</Link>
            </li>
            <li>
              <Link to="/hilfe">Hilfe &amp; Sicherheit</Link>
            </li>
            <li>
              <Link to="/inserieren">Anzeige aufgeben</Link>
            </li>
            <li>
              <a href={`mailto:${SITE.supportEmail}`}>Kontakt</a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Beliebte Kategorien</h4>
          <ul>
            {CATEGORIES.slice(0, 5).map((c) => (
              <li key={c.slug}>
                <Link to={`/s?kategorie=${c.slug}`}>{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Rechtliches</h4>
          <ul>
            <li>
              <Link to="/impressum">Impressum</Link>
            </li>
            <li>
              <Link to="/datenschutz">Datenschutz</Link>
            </li>
            <li>
              <Link to="/agb">Nutzungsbedingungen</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="container site-footer__bottom">
        © {new Date().getFullYear()} {SITE.name}. Alle Rechte vorbehalten.
      </div>
    </footer>
  );
}
