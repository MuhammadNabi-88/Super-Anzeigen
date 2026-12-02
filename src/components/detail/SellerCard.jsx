import { Link } from "../../router";
import { formatMemberSince } from "../../utils/format";
import Avatar from "../common/Avatar";
import Badge from "../common/Badge";
import Icon from "../common/Icon";

export default function SellerCard({ seller, activeCount }) {
  if (!seller) return null;
  return (
    <section className="seller" aria-label="Anbieter">
      <div className="seller__top">
        <Avatar name={seller.display_name} src={seller.avatar_url} size={48} />
        <div>
          <Link to={`/nutzer/${seller.id}`} className="seller__name">
            {seller.display_name}
          </Link>
          <div>
            <Badge
              tone={seller.user_type === "gewerblich" ? "primary" : "neutral"}
            >
              {seller.user_type === "gewerblich"
                ? "Gewerblicher Nutzer"
                : "Privater Nutzer"}
            </Badge>
          </div>
        </div>
      </div>
      <ul className="seller__facts">
        <li>
          <Icon name="user" size={16} /> Aktiv seit{" "}
          {formatMemberSince(seller.created_at)}
        </li>
        {activeCount !== undefined && (
          <li>
            <Icon name="tag" size={16} /> {activeCount}{" "}
            {activeCount === 1 ? "Anzeige" : "Anzeigen"} online
          </li>
        )}
      </ul>
      <Link to={`/nutzer/${seller.id}`} className="seller__all">
        Alle Anzeigen ansehen
      </Link>
    </section>
  );
}
