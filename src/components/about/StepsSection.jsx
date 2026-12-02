import { STEPS } from "../../data/aboutContent";

function Step({ number, step }) {
  return (
    <li className="about-step">
      <span className="about-step__num" aria-hidden="true">
        {number}
      </span>
      <div className="about-step__body">
        <h3 className="about-step__title">{step.title}</h3>
        <p className="about-step__text">{step.text}</p>
        {step.note && <span className="about-step__note">{step.note}</span>}
      </div>
    </li>
  );
}

export default function StepsSection() {
  return (
    <section className="about-section" aria-labelledby="steps-title">
      <div className="about-wrap about-wrap--narrow">
        <h2 id="steps-title" className="about-h2">
          So funktioniert’s
        </h2>
        <p className="about-lead">In sechs Schritten vom Stöbern zur eigenen Anzeige.</p>
        <ol className="about-steps">
          {STEPS.map((s, i) => (
            <Step key={s.id} number={i + 1} step={s} />
          ))}
        </ol>
      </div>
    </section>
  );
}
