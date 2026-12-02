import Icon from "../common/Icon";
import { Link } from "../../router";

export default function SafetyBox() {
  return (
    <aside className="safety">
      <Icon name="shield" size={22} />
      <div>
        <strong>Sicher kaufen</strong>
        <p>
          Zahle nie im Voraus, triff dich an einem öffentlichen Ort und prüfe
          die Ware vor dem Bezahlen.{" "}
          <Link to="/hilfe">Mehr Sicherheitstipps</Link>
        </p>
      </div>
    </aside>
  );
}
