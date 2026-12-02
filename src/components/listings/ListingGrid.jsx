import ListingCard from "./ListingCard";
import ListingRow from "./ListingRow";
import ListingSkeleton from "./ListingSkeleton";

export default function ListingGrid({
  listings,
  loading,
  view = "grid",
  skeletons = 8,
  minimal = false,
}) {
  const cls =
    view === "list" ? "llist" : `lgrid ${minimal ? "lgrid--tight" : ""}`;
  return (
    <div className={cls}>
      {listings.map((l) =>
        view === "list" ? (
          <ListingRow key={l.id} listing={l} />
        ) : (
          <ListingCard key={l.id} listing={l} />
        ),
      )}
      {loading && <ListingSkeleton view={view} count={skeletons} />}
    </div>
  );
}
