import { usePageTitle } from "../hooks/usePageTitle";
import { HELP_SECTIONS } from "../data/helpContent";
import { FAQ } from "../data/aboutContent";
import { SITE } from "../config/site";

export default function HelpPage() {
  usePageTitle("Hilfe & Sicherheit");
  return (
    <div className="container container--narrow page stack">
      <h1>Hilfe &amp; Sicherheit</h1>
      {HELP_SECTIONS.map((s) => (
        <section key={s.title} className="card">
          <h2>{s.title}</h2>
          <ul className="help-list">
            {s.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </section>
      ))}
      <section className="card">
        <h2>Häufige Fragen</h2>
        <div className="about-faq" style={{ marginTop: 12 }}>
          {FAQ.map((f) => (
            <details key={f.q} className="about-faq__item">
              <summary className="about-faq__q">{f.q}</summary>
              <p className="about-faq__a">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      <p className="muted">
        Noch Fragen? Schreib uns an{" "}
        <a href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>.
      </p>
    </div>
  );
}
