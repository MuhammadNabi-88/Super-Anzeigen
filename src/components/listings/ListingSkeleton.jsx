export default function ListingSkeleton({ view = "grid", count = 8 }) {
  return Array.from({ length: count }, (_, i) => (
    <div
      key={i}
      className={
        view === "list" ? "lrow lrow--skeleton" : "lcard lcard--skeleton"
      }
      aria-hidden="true"
    >
      <div className="skeleton skeleton--img" />
      <div className="skeleton-lines">
        <div className="skeleton" style={{ width: "40%" }} />
        <div className="skeleton" style={{ width: "85%" }} />
        <div className="skeleton" style={{ width: "55%" }} />
      </div>
    </div>
  ));
}
