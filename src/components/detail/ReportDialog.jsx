import { useState } from "react";
import { useToast } from "../../context/ToastContext";
import { createReport } from "../../services/reportsService";
import Modal from "../common/Modal";
import Button from "../common/Button";
import Field from "../common/Field";

const REASONS = [
  "Betrug oder Verdacht auf Betrug",
  "Verbotener oder gefährlicher Artikel",
  "Falsche Kategorie oder irreführende Angaben",
  "Beleidigend oder unangemessen",
  "Doppelte Anzeige",
  "Sonstiges",
];

export default function ReportDialog({ listingId, userId, onClose }) {
  const toast = useToast();
  const [reason, setReason] = useState(REASONS[0]);
  const [details, setDetails] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const { error } = await createReport({
      listingId,
      reporterId: userId,
      reason,
      details,
    });
    setBusy(false);
    if (error) return toast.error("Die Meldung konnte nicht gesendet werden.");
    toast.success("Danke! Wir prüfen die Anzeige.");
    onClose();
  };

  return (
    <Modal title="Anzeige melden" onClose={onClose}>
      <form className="stack" onSubmit={submit}>
        <Field label="Grund">
          {(id) => (
            <select
              id={id}
              className="select"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            >
              {REASONS.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          )}
        </Field>
        <Field label="Details (optional)">
          {(id) => (
            <textarea
              id={id}
              className="textarea"
              style={{ minHeight: 90 }}
              maxLength={500}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          )}
        </Field>
        <div className="modal__actions">
          <Button variant="secondary" onClick={onClose}>
            Abbrechen
          </Button>
          <Button type="submit" loading={busy}>
            Melden
          </Button>
        </div>
      </form>
    </Modal>
  );
}
