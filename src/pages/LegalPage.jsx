import { usePageTitle } from "../hooks/usePageTitle";
import { LEGAL } from "../data/legalContent";

export default function LegalPage({ doc }) {
  const page = LEGAL[doc];
  usePageTitle(page.title);
  return (
    <div className="container container--narrow page stack">
      <h1>{page.title}</h1>
      <p className="alert alert--info">
        Hinweis für den Betreiber: Dies ist eine Vorlage. Trage deine echten
        Angaben ein und lass die Texte rechtlich prüfen (Datei
        src/data/legalContent.js).
      </p>
      {page.sections.map((s) => (
        <section key={s.h} className="card stack">
          <h2 style={{ fontSize: 20 }}>{s.h}</h2>
          {s.p.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </section>
      ))}
    </div>
  );
}
