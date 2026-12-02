import Button from "../common/Button";
import { Link } from "../../router";
import { SCHNELLORTE } from "../../data/cities";

export default function HomeHero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__eyebrow">Kostenlos kaufen &amp; verkaufen</p>
          <h1>Dein Marktplatz für ganz Deutschland.</h1>
          <p className="hero__lead">
            Finde Schnäppchen in deiner Nähe oder verkaufe, was du nicht mehr
            brauchst. In wenigen Minuten, ohne Gebühren.
          </p>
          <div className="row hero__cta">
            <Button to="/s" size="lg" variant="accent">
              Anzeigen entdecken
            </Button>
            <Button to="/inserieren" size="lg" variant="secondary" icon="plus">
              Kostenlos inserieren
            </Button>
          </div>
          <p className="hero__cities">
            <span>Beliebt:</span>
            {SCHNELLORTE.map((c) => (
              <Link key={c} to={`/s?ort=${encodeURIComponent(c)}`}>
                {c}
              </Link>
            ))}
          </p>
        </div>
        <div className="hero__art" aria-hidden="true">
          <div className="hero__bubble hero__bubble--a">
            🚗<span>12.500 €</span>
          </div>
          <div className="hero__bubble hero__bubble--b">
            🛋️<span>Zu verschenken</span>
          </div>
          <div className="hero__bubble hero__bubble--c">
            📱<span>449 € VB</span>
          </div>
          <div className="hero__orb" />
        </div>
      </div>
    </section>
  );
}
