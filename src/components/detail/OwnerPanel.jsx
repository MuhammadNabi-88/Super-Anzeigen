import { useState } from "react";
import { useRouter } from "../../router";
import { useListingActions } from "../../hooks/useListingActions";
import { useToast } from "../../context/ToastContext";
import Button from "../common/Button";
import Badge from "../common/Badge";
import ConfirmDialog from "../common/ConfirmDialog";
import OwnerStats from "./OwnerStats";
import PrintSign from "./PrintSign";
import BoostOptions from "./BoostOptions";

const STATUS = {
  active: ["success", "Online"],
  reserved: ["primary", "Reserviert"],
  paused: ["neutral", "Pausiert"],
  sold: ["danger", "Verkauft"],
  blocked: ["danger", "Gesperrt"],
};

// "Deine Anzeige": Kennzahlen, Aktionen und Hervorhebungen. Wird nur dem Besitzer angezeigt.
export default function OwnerPanel({ listing, views, onChanged }) {
  const { navigate } = useRouter();
  const toast = useToast();
  const [confirm, setConfirm] = useState(false);
  const [sign, setSign] = useState(false);
  const { busy, setStatus, extend, remove } = useListingActions(
    listing,
    onChanged,
  );
  const [tone, label] = STATUS[listing.status] || STATUS.active;
  const total = 90 * 86400000;
  const pct = listing.expires_at
    ? Math.max(
        0,
        Math.min(
          100,
          ((new Date(listing.expires_at).getTime() - Date.now()) / total) * 100,
        ),
      )
    : 100;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link kopiert.");
    } catch {
      toast.error("Link konnte nicht kopiert werden.");
    }
  };

  return (
    <section className="card opanel" aria-label="Deine Anzeige">
      <header className="opanel__head">
        <div>
          <p className="opanel__kicker">Deine Anzeige</p>
          <div className="row">
            <Badge tone={tone}>{label}</Badge>
          </div>
        </div>
        <div className="opanel__life" aria-hidden="true">
          <span style={{ width: `${pct}%` }} />
        </div>
      </header>

      <OwnerStats listing={listing} views={views} />

      <div className="opanel__actions">
        <Button to={`/anzeige/${listing.id}/bearbeiten`} icon="edit">
          Bearbeiten
        </Button>
        {listing.status === "active" && (
          <Button
            variant="secondary"
            disabled={busy}
            onClick={() => setStatus("reserved", "Anzeige ist reserviert.")}
          >
            Reservieren
          </Button>
        )}
        {listing.status === "reserved" && (
          <Button
            variant="secondary"
            disabled={busy}
            onClick={() => setStatus("active", "Reservierung aufgehoben.")}
          >
            Reservierung aufheben
          </Button>
        )}
        {["active", "reserved"].includes(listing.status) && (
          <Button
            variant="secondary"
            disabled={busy}
            onClick={() => setStatus("paused", "Anzeige pausiert.")}
          >
            Pausieren
          </Button>
        )}
        {listing.status === "paused" && (
          <Button
            variant="secondary"
            disabled={busy}
            onClick={() => setStatus("active", "Anzeige ist wieder online.")}
          >
            Aktivieren
          </Button>
        )}
        {!["sold", "blocked"].includes(listing.status) && (
          <Button
            variant="secondary"
            icon="check"
            disabled={busy}
            onClick={() => setStatus("sold", "Als verkauft markiert.")}
          >
            Verkauft
          </Button>
        )}
        {listing.status === "sold" && (
          <Button
            variant="secondary"
            disabled={busy}
            onClick={() => setStatus("active", "Anzeige ist wieder online.")}
          >
            Wieder anbieten
          </Button>
        )}
        {listing.status !== "blocked" && (
          <Button variant="secondary" disabled={busy} onClick={extend}>
            +90 Tage
          </Button>
        )}
        <Button variant="ghost" icon="share" onClick={copyLink}>
          Link kopieren
        </Button>
        <Button variant="ghost" icon="list" onClick={() => setSign(true)}>
          Verkaufsschild drucken
        </Button>
        <Button variant="ghost" icon="trash" onClick={() => setConfirm(true)}>
          Löschen
        </Button>
      </div>

      <BoostOptions />
      {sign && <PrintSign listing={listing} onDone={() => setSign(false)} />}

      {confirm && (
        <ConfirmDialog
          title="Anzeige löschen?"
          text="Die Anzeige und alle Fotos werden endgültig gelöscht."
          confirmLabel="Endgültig löschen"
          danger
          busy={busy}
          onConfirm={async () => {
            if (await remove()) navigate("/meine-anzeigen");
            setConfirm(false);
          }}
          onCancel={() => setConfirm(false)}
        />
      )}
    </section>
  );
}
