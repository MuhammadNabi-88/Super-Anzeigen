import { useRef, useState } from "react";
import { COMMON_FIELDS, FORM_TABS } from "../../data/aboutContent";

export default function FormDemo() {
  const [active, setActive] = useState(FORM_TABS[0].id);
  const tabRefs = useRef({});
  const current = FORM_TABS.find((t) => t.id === active);

  const onKeyDown = (e, index) => {
    const last = FORM_TABS.length - 1;
    let next = null;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = last;
    if (next === null) return;
    e.preventDefault();
    const id = FORM_TABS[next].id;
    setActive(id);
    tabRefs.current[id]?.focus();
  };

  return (
    <section className="about-section about-section--tint" aria-labelledby="demo-title">
      <div className="about-wrap">
        <div className="about-demo">
          <div className="about-demo__intro">
            <h2 id="demo-title" className="about-h2">
              Das Formular passt sich an
            </h2>
            <p className="about-lead">
              Wähle eine Kategorie und sieh, welche Angaben du für deine Anzeige machst. Du füllst nur aus, was wirklich dazugehört.
            </p>
          </div>

          <div className="about-demo__panel">
            <div className="about-tabs" role="tablist" aria-label="Kategorie wählen">
              {FORM_TABS.map((t, i) => (
                <button
                  key={t.id}
                  ref={(el) => {
                    tabRefs.current[t.id] = el;
                  }}
                  id={`tab-${t.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active === t.id}
                  aria-controls={`panel-${t.id}`}
                  tabIndex={active === t.id ? 0 : -1}
                  className="about-tab"
                  onClick={() => setActive(t.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  <span aria-hidden="true">{t.icon}</span> {t.label}
                </button>
              ))}
            </div>

            <div
              key={current.id}
              id={`panel-${current.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${current.id}`}
              className="about-formcard"
            >
              <p className="about-formcard__head">
                Anzeige erstellen · <strong>{current.label}</strong>
              </p>
              <dl className="about-fields about-fields--common">
                {COMMON_FIELDS.map((f) => (
                  <div key={f.label} className="about-field">
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="about-formcard__sub">Nur für {current.label}: {current.hint}</p>
              <dl className="about-fields">
                {current.fields.map((f) => (
                  <div key={f} className="about-field about-field--dynamic">
                    <dt>{f}</dt>
                    <dd aria-hidden="true" />
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
