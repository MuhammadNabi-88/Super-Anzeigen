import { useFavorites } from "../../context/FavoritesContext";
import Icon from "../common/Icon";

export default function FavoriteButton({ listingId, className = "" }) {
  const { isFavorite, toggle } = useFavorites();
  const fav = isFavorite(listingId);
  return (
    <button
      type="button"
      className={`fav-btn ${fav ? "is-fav" : ""} ${className}`}
      aria-pressed={fav}
      aria-label={fav ? "Von Merkliste entfernen" : "Zur Merkliste hinzufügen"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(listingId);
      }}
    >
      <Icon name="heart" size={20} filled={fav} />
    </button>
  );
}
