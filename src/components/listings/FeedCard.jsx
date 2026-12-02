import { Link } from "../../router";
import { formatDate, formatPrice } from "../../utils/format";
import Icon from "../common/Icon";
import Badge from "../common/Badge";
import FavoriteButton from "./FavoriteButton";
import ListingImage from "./ListingImage";

const snippet = (text, n = 150) => {
  const t = String(text || "")
    .replace(/\s+/g, " ")
    .trim();
  return t.length > n ? `${t.slice(0, n).trimEnd()} …` : t;
};

// Karte für den Feed. feature = große Bildkarte (Text liegt auf dem Foto), sonst kompakte Karte.
export default function FeedCard({ listing, feature = false }) {
  const price =
    formatPrice(listing.price, listing.price_type) || "Preis im Inserat";
  const where = `${listing.postal_code ? `${listing.postal_code} ` : ""}${listing.city}`;
  const badges = (listing.is_top || listing.status === "reserved") && (
    <span className="fcard__badges">
      {listing.is_top && <Badge tone="top">★ TOP</Badge>}
      {listing.status === "reserved" && (
        <Badge tone="primary">Reserviert</Badge>
      )}
    </span>
  );

  if (feature) {
    return (
      <article className="fcard fcard--feature">
        <Link
          to={`/anzeige/${listing.id}`}
          className="fcard__link"
          aria-label={listing.title}
        >
          <div className="fcard__media">
            <ListingImage listing={listing} />
            <div className="fcard__shade" />
          </div>
          {badges}
          <div className="fcard__overlay">
            <p className="fcard__price">{price}</p>
            <h3 className="fcard__title">{listing.title}</h3>
            {listing.description && (
              <p className="fcard__desc">{snippet(listing.description)}</p>
            )}
            <div className="fcard__foot">
              <span className="fcard__where">
                <Icon name="pin" size={15} /> {where}
              </span>
              <span className="fcard__go">
                Ansehen <Icon name="right" size={16} />
              </span>
            </div>
          </div>
        </Link>
        <FavoriteButton listingId={listing.id} className="fcard__fav" />
      </article>
    );
  }

  return (
    <article className="fcard">
      <Link
        to={`/anzeige/${listing.id}`}
        className="fcard__link"
        aria-label={listing.title}
      >
        <div className="fcard__media">
          <ListingImage listing={listing} />
          {badges}
          <span className="fcard__pill">{price}</span>
        </div>
        <div className="fcard__body">
          <h3 className="fcard__title">{listing.title}</h3>
          <p className="fcard__meta">
            <Icon name="pin" size={14} /> {where} ·{" "}
            {formatDate(listing.created_at)}
          </p>
        </div>
      </Link>
      <FavoriteButton listingId={listing.id} className="fcard__fav" />
    </article>
  );
}
