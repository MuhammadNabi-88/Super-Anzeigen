import { BOOST_ENABLED, BOOST_OPTIONS } from "../../config/site";
import Button from "../common/Button";
import Badge from "../common/Badge";

export default function BoostOptions() {
  return (
    <details className="boost">
      <summary className="boost__summary">
        Mehr Sichtbarkeit{" "}
        {!BOOST_ENABLED && <Badge tone="primary">Bald verfügbar</Badge>}
      </summary>
      <div className="boost__grid">
        {BOOST_OPTIONS.map((o) => (
          <article key={o.id} className="boost__card">
            <span className="boost__emoji" aria-hidden="true">
              {o.emoji}
            </span>
            <h3>{o.name}</h3>
            <p className="muted small">{o.text}</p>
            <p className="boost__price">
              <strong>{o.price}</strong>{" "}
              <span className="muted small">{o.duration}</span>
            </p>
            <Button
              variant="secondary"
              size="sm"
              full
              disabled={!BOOST_ENABLED}
            >
              {BOOST_ENABLED ? "Auswählen" : "Bald verfügbar"}
            </Button>
          </article>
        ))}
      </div>
      <p className="muted small">Alle Preise inkl. MwSt.</p>
    </details>
  );
}
