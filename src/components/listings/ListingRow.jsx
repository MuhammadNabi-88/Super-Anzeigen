import { Link } from "../../router";
import { formatDate, formatPrice } from "../../utils/format";
import { getCategoryName } from "../../data/categories";
import Icon from "../common/Icon";
import Badge from "../common/Badge";
import FavoriteButton from "./FavoriteButton";
import ListingImage from "./ListingImage";

// Listenansicht (wie bei Kleinanzeigen): Bild links, Infos rechts
export default function ListingRow({ listing }) {
  const price = formatPrice(listing.price, listing.price_type);
  return (
    <article className="lrow">
      <Link
        to={`/anzeige/${listing.id}`}
        className="lrow__link"
        aria-label={listing.title}
      >
        <div className="lrow__media">
          <ListingImage listing={listing} />
          {listing.images.length > 1 && (
            <span className="lcard__count">
              <Icon name="camera" size={14} /> {listing.images.length}
            </span>
          )}
        </div>
        <div className="lrow__body">
          <div className="lrow__top">
            <span className="lrow__loc">
              <Icon name="pin" size={14} />{" "}
              {listing.postal_code ? `${listing.postal_code} ` : ""}
              {listing.city}
            </span>
            <span className="lrow__date">{formatDate(listing.created_at)}</span>
          </div>
          <h3 className="lrow__title">{listing.title}</h3>
          <p className="lrow__price">{price || "Preis im Inserat"}</p>
          <div className="lrow__tags">
            {listing.is_top && <Badge tone="top">★ TOP</Badge>}
            {listing.status === "reserved" && (
              <Badge tone="primary">Reserviert</Badge>
            )}
            <Badge>{getCategoryName(listing.category_slug)}</Badge>
            {listing.shipping && <Badge tone="primary">Versand möglich</Badge>}
            {listing.offer_type === "gesuch" && (
              <Badge tone="success">Gesuch</Badge>
            )}
          </div>
        </div>
      </Link>
      <FavoriteButton listingId={listing.id} className="lrow__fav" />
    </article>
  );
}
