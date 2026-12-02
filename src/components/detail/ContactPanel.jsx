import { useState } from "react";
import { useRouter } from "../../router";
import { useAuth } from "../../context/AuthContext";
import { useFavorites } from "../../context/FavoritesContext";
import Button from "../common/Button";
import Icon from "../common/Icon";
import ShareButton from "./ShareButton";
import ReportDialog from "./ReportDialog";

export default function ContactPanel({ listing }) {
  const { user } = useAuth();
  const { path, navigate } = useRouter();
  const { isFavorite, toggle } = useFavorites();
  const [reporting, setReporting] = useState(false);
  const own = user?.id === listing.user_id;
  const fav = isFavorite(listing.id);

  const report = () =>
    user
      ? setReporting(true)
      : navigate(`/anmelden?weiter=${encodeURIComponent(path)}`);

  return (
    <div className="cpanel">
      {!own && (
        <Button
          variant="secondary"
          full
          onClick={() => toggle(listing.id)}
          aria-pressed={fav}
          className={fav ? "is-fav" : ""}
        >
          <Icon name="heart" size={18} filled={fav} />{" "}
          {fav ? "Gemerkt" : "Merken"}
        </Button>
        // <Button
        //   full
        //   size="lg"
        //   icon="message"
        //   className="cpanel__main"
        //   onClick={() =>
        //     document
        //       .getElementById("nachricht")
        //       ?.scrollIntoView({ behavior: "smooth", block: "center" })
        //   }
        // >
        //   Nachricht schreiben
        // </Button>
      )}
      {listing.contact_phone && !own && (
        <a
          className="btn btn--secondary btn--md btn--full"
          href={`tel:${listing.contact_phone}`}
        >
          <Icon name="phone" size={18} /> Anrufen: {listing.contact_phone}
        </a>
      )}
      <div className="cpanel__pair">
        <Button
          variant="secondary"
          icon="heart"
          full
          onClick={() => toggle(listing.id)}
          aria-pressed={fav}
          className={fav ? "is-fav" : ""}
        >
          {fav ? "Gemerkt" : "Merken"}
        </Button>
        <ShareButton title={listing.title} />
      </div>
      {!own && (
        <button className="cpanel__report" onClick={report}>
          Anzeige melden
        </button>
      )}
      {reporting && (
        <ReportDialog
          listingId={listing.id}
          userId={user.id}
          onClose={() => setReporting(false)}
        />
      )}
    </div>
  );
}
