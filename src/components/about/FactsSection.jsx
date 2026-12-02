import { FACTS } from "../../data/aboutContent";

export default function FactsSection() {
  return (
    <section className="about-section" aria-labelledby="facts-title">
      <div className="about-wrap about-wrap--narrow">
        <h2 id="facts-title" className="about-h2">
          Gut zu wissen
        </h2>
        <ul className="about-facts">
          {FACTS.map((f) => (
            <li key={f.title} className="about-fact">
              <h3 className="about-fact__title">{f.title}</h3>
              <p className="about-fact__text">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
