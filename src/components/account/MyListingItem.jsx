import { useState } from "react";
import { Link } from "../../router";
import { formatDate, formatPrice } from "../../utils/format";
import { useListingActions } from "../../hooks/useListingActions";
import Badge from "../common/Badge";
import Button from "../common/Button";
import ConfirmDialog from "../common/ConfirmDialog";
import ListingImage from "../listings/ListingImage";

const STATUS = {
  active: ["success", "Online"],
  reserved: ["primary", "Reserviert"],
  paused: ["neutral", "Pausiert"],
  sold: ["danger", "Verkauft"],
  blocked: ["danger", "Gesperrt"],
};

export default function MyListingItem({ listing, onChanged }) {
  const [confirm, setConfirm] = useState(false);
  const { busy, setStatus, extend, remove } = useListingActions(
    listing,
    onChanged,
  );
  const [tone, label] = STATUS[listing.status] || STATUS.active;

  return (
    <article className="myitem card">
      <Link to={`/anzeige/${listing.id}`} className="myitem__img">
        <ListingImage listing={listing} />
      </Link>
      <div className="myitem__body">
        <div className="row">
          <Badge tone={tone}>{label}</Badge>
          <span className="muted small">{formatDate(listing.created_at)}</span>
        </div>
        <Link to={`/anzeige/${listing.id}`} className="myitem__title">
          {listing.title}
        </Link>
        <p className="myitem__price">
          {formatPrice(listing.price, listing.price_type) || "Preis im Inserat"}
        </p>
        <div className="row myitem__actions">
          <Button
            to={`/anzeige/${listing.id}/bearbeiten`}
            variant="secondary"
            size="sm"
            icon="edit"
          >
            Bearbeiten
          </Button>
          {listing.status === "active" && (
            <Button
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => setStatus("reserved", "Anzeige ist reserviert.")}
            >
              Reservieren
            </Button>
          )}
          {listing.status === "reserved" && (
            <Button
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => setStatus("active", "Reservierung aufgehoben.")}
            >
              Reservierung aufheben
            </Button>
          )}
          {["active", "reserved"].includes(listing.status) && (
            <Button
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => setStatus("paused", "Anzeige pausiert.")}
            >
              Pausieren
            </Button>
          )}
          {listing.status === "paused" && (
            <Button
              variant="secondary"
              size="sm"
              disabled={busy}
              onClick={() => setStatus("active", "Anzeige ist wieder online.")}
            >
              Aktivieren
            </Button>
          )}
          {!["sold", "blocked"].includes(listing.status) && (
            <Button
              variant="secondary"
              size="sm"
              disabled={busy}
              icon="check"
              onClick={() => setStatus("sold", "Als verkauft markiert.")}
            >
              Verkauft
            </Button>
          )}
          {listing.status !== "blocked" && (
            <Button variant="ghost" size="sm" disabled={busy} onClick={extend}>
              Verlängern
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            icon="trash"
            onClick={() => setConfirm(true)}
          >
            Löschen
          </Button>
        </div>
      </div>
      {confirm && (
        <ConfirmDialog
          title="Anzeige löschen?"
          text="Die Anzeige und alle Fotos werden endgültig gelöscht."
          confirmLabel="Endgültig löschen"
          danger
          busy={busy}
          onConfirm={async () => {
            await remove();
            setConfirm(false);
          }}
          onCancel={() => setConfirm(false)}
        />
      )}
    </article>
  );
}
