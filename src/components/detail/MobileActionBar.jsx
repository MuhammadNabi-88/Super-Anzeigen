import { useAuth } from "../../context/AuthContext";
import Button from "../common/Button";
import Icon from "../common/Icon";
import FavoriteButton from "../listings/FavoriteButton";

// Feste Leiste über der mobilen Tab-Leiste: Schreiben, Anrufen, Merken sind immer in Daumen-Reichweite.
export default function MobileActionBar({ listing }) {
  const { user } = useAuth();
  if (user?.id === listing.user_id) return null;
  return (
    <div className="mbar" role="region" aria-label="Schnellaktionen">
      <FavoriteButton listingId={listing.id} className="mbar__fav" />
      {listing.contact_phone && (
        <a
          className="mbar__call"
          href={`tel:${listing.contact_phone}`}
          aria-label="Anrufen"
        >
          <Icon name="phone" size={20} />
        </a>
      )}
      <Button
        full
        icon="message"
        onClick={() =>
          document
            .getElementById("nachricht")
            ?.scrollIntoView({ behavior: "smooth", block: "center" })
        }
      >
        Nachricht schreiben
      </Button>
    </div>
  );
}
