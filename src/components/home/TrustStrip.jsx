import Icon from "../common/Icon";

const ITEMS = [
  {
    icon: "tag",
    title: "Immer kostenlos",
    text: "Anzeigen aufgeben und stöbern kostet nichts.",
  },
  {
    icon: "pin",
    title: "Überall in Deutschland",
    text: "Finde Angebote in deiner Stadt oder deutschlandweit.",
  },
  {
    icon: "shield",
    title: "Sicher chatten",
    text: "Schreibe direkt mit Käufern und Verkäufern, ohne deine Nummer zu teilen.",
  },
];

export default function TrustStrip() {
  return (
    <section className="section">
      <div className="container trust">
        {ITEMS.map((i) => (
          <div key={i.title} className="trust__item">
            <span className="trust__icon">
              <Icon name={i.icon} size={22} />
            </span>
            <div>
              <h3>{i.title}</h3>
              <p className="muted">{i.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
