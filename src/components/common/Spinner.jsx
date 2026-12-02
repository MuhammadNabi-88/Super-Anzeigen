export default function Spinner({ fullPage = false, label = "Lädt…" }) {
  return (
    <div
      className={fullPage ? "spinner-wrap spinner-wrap--page" : "spinner-wrap"}
      role="status"
    >
      <span className="spinner" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
