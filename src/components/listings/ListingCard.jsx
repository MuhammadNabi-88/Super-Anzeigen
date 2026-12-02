import { Link } from "../../router";
import { formatDate, formatPrice } from "../../utils/format";
import Icon from "../common/Icon";
import Badge from "../common/Badge";
import FavoriteButton from "./FavoriteButton";
import ListingImage from "./ListingImage";

export default function ListingCard({ listing }) {
  const price = formatPrice(listing.price, listing.price_type);
  return (
    <article className="lcard">
      <Link
        to={`/anzeige/${listing.id}`}
        className="lcard__link"
        aria-label={listing.title}
      >
        <div className="lcard__media">
          <ListingImage listing={listing} />
          {(listing.is_top || listing.status === "reserved") && (
            <span className="lcard__top">
              {listing.is_top && <Badge tone="top">★ TOP</Badge>}
              {listing.status === "reserved" && (
                <Badge tone="primary">Reserviert</Badge>
              )}
            </span>
          )}
          {listing.images.length > 1 && (
            <span className="lcard__count">
              <Icon name="camera" size={14} /> {listing.images.length}
            </span>
          )}
        </div>
        <div className="lcard__body">
          <p className="lcard__price">{price || "Preis im Inserat"}</p>
          <h3 className="lcard__title">{listing.title}</h3>
          <p className="lcard__meta">
            <Icon name="pin" size={14} />{" "}
            {listing.postal_code ? `${listing.postal_code} ` : ""}
            {listing.city}
          </p>
          <p className="lcard__date">{formatDate(listing.created_at)}</p>
        </div>
      </Link>
      <FavoriteButton listingId={listing.id} className="lcard__fav" />
    </article>
  );
}
