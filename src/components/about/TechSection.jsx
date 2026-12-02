import { TECH } from "../../data/aboutContent";

export default function TechSection() {
  return (
    <section className="about-section about-section--compact" aria-labelledby="tech-title">
      <div className="about-wrap about-wrap--narrow">
        <h2 id="tech-title" className="about-h3">
          Gebaut mit
        </h2>
        <dl className="about-tech">
          {TECH.map((t) => (
            <div key={t.name} className="about-tech__row">
              <dt>{t.name}</dt>
              <dd>{t.role}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
