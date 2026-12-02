import { FAQ } from "../../data/aboutContent";

export default function FaqSection() {
  return (
    <section className="about-section about-section--tint" aria-labelledby="faq-title">
      <div className="about-wrap about-wrap--narrow">
        <h2 id="faq-title" className="about-h2">
          Häufige Fragen
        </h2>
        <div className="about-faq">
          {FAQ.map((item) => (
            <details key={item.q} className="about-faq__item">
              <summary className="about-faq__q">{item.q}</summary>
              <p className="about-faq__a">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
