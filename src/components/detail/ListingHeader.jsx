import { Link } from "../../router";
import { formatDate, formatPrice } from "../../utils/format";
import Icon from "../common/Icon";
import Badge from "../common/Badge";
import ViewCounter from "./ViewCounter";

export default function ListingHeader({ listing, views, onViews, path = [] }) {
  const price = formatPrice(listing.price, listing.price_type);
  const cat = path[path.length - 1];
  return (
    <div className="lhead">
      <div className="lhead__tags">
        {cat && (
          <Link to={`/s?kategorie=${cat.slug}`} className="lhead__cat">
            {path[0]?.icon} {cat.name}
          </Link>
        )}
        {listing.is_top && <Badge tone="top">★ TOP</Badge>}
        {listing.offer_type === "gesuch" && (
          <Badge tone="success">Gesuch</Badge>
        )}
        {listing.status === "reserved" && (
          <Badge tone="primary">Reserviert</Badge>
        )}
        {listing.status === "sold" && <Badge tone="danger">Verkauft</Badge>}
        {listing.status === "paused" && <Badge>Pausiert</Badge>}
      </div>
      <h1 className="lhead__title">{listing.title}</h1>
      {price && (
        <p className="lhead__price">
          {price}
          {listing.shipping && <small>Versand möglich</small>}
        </p>
      )}
      <ul className="lhead__meta">
        <li>
          <Icon name="pin" size={16} />{" "}
          {listing.postal_code ? `${listing.postal_code} ` : ""}
          {listing.city}
        </li>
        <li>
          <Icon name="tag" size={16} /> {formatDate(listing.created_at)}
        </li>
        <li>
          <ViewCounter listingId={listing.id} views={views} onViews={onViews} />
        </li>
      </ul>
    </div>
  );
}
