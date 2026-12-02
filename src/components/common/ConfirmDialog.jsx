import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDialog({
  title,
  text,
  confirmLabel = "Bestätigen",
  danger = false,
  busy = false,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="muted">{text}</p>
      <div className="modal__actions">
        <Button variant="secondary" onClick={onCancel}>
          Abbrechen
        </Button>
        <Button
          variant={danger ? "danger" : "primary"}
          loading={busy}
          onClick={onConfirm}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
