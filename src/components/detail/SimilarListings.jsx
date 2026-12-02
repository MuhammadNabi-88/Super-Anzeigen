import { getSimilarListings } from "../../services/listingsService";
import { useAsync } from "../../hooks/useAsync";
import ListingGrid from "../listings/ListingGrid";

export default function SimilarListings({ listing }) {
  const { data } = useAsync(() => getSimilarListings(listing), [listing.id]);
  const items = data?.data || [];
  if (!items.length) return null;
  return (
    <section className="detail-similar">
      <h2>Das könnte dich auch interessieren</h2>
      <ListingGrid listings={items} minimal />
    </section>
  );
}
