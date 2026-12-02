import { findCategory } from "../../data/categories";

// Zeigt das Titelbild oder einen schönen Platzhalter mit Kategorie-Symbol
export default function ListingImage({ listing, className = "" }) {
  const entry = findCategory(listing.category_slug);
  const emoji = entry?.parent?.icon || entry?.category.icon || "📦";
  return (
    <div className={`limg ${className}`}>
      {listing.cover ? (
        <img
          src={listing.cover}
          alt={listing.title}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span className="limg__ph" aria-hidden="true">
          {emoji}
        </span>
      )}
    </div>
  );
}
