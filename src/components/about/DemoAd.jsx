import { DEMO_AD } from "../../data/aboutContent";

export default function DemoAd() {
  const ad = DEMO_AD;
  return (
    <figure className="about-ad-wrap">
      <article className="about-ad" aria-label="Beispielanzeige">
        <div className="about-ad__img" aria-hidden="true">
          <span className="about-ad__emoji">🚗</span>
          <span className="about-ad__tag">Beispiel</span>
        </div>
        <div className="about-ad__body">
          <p className="about-ad__cat">{ad.category}</p>
          <h3 className="about-ad__title">{ad.title}</h3>
          <p className="about-ad__price">{ad.price}</p>
          <p className="about-ad__city">📍 {ad.city}</p>
          <dl className="about-ad__specs">
            {ad.specs.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="about-ad__seller">
            <span className="about-ad__avatar" aria-hidden="true">
              {ad.seller[0]}
            </span>
            <span>
              <strong>{ad.seller}</strong>
              <br />
              <small>Privater Nutzer</small>
            </span>
          </div>
          <button type="button" className="about-btn about-btn--solid" disabled>
            Nachricht schreiben
          </button>
        </div>
      </article>
      <figcaption className="about-caption">
        Eine Beispielanzeige. So sieht eine Auto-Anzeige für Käufer aus.
      </figcaption>
    </figure>
  );
}
