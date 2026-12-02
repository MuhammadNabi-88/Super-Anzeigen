import { usePageTitle } from "../hooks/usePageTitle";
import { useAsync } from "../hooks/useAsync";
import { getProfile } from "../services/profilesService";
import { searchListings } from "../services/listingsService";
import ProfileHeader from "../components/account/ProfileHeader";
import ListingGrid from "../components/listings/ListingGrid";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";

export default function SellerPage({ params }) {
  const p = useAsync(() => getProfile(params.id), [params.id]);
  const l = useAsync(
    () => searchListings({ userId: params.id, pageSize: 48 }),
    [params.id],
  );
  const profile = p.data?.data;
  usePageTitle(profile?.display_name);
  if (p.loading) return <Spinner fullPage />;
  if (!profile)
    return (
      <div className="container page">
        <EmptyState emoji="🙈" title="Nutzer nicht gefunden" />
      </div>
    );
  const items = l.data?.data || [];
  return (
    <div className="container page stack">
      <ProfileHeader profile={profile} count={l.data?.count} />
      <h2>Anzeigen von {profile.display_name}</h2>
      {l.loading ? (
        <Spinner />
      ) : items.length ? (
        <ListingGrid listings={items} />
      ) : (
        <EmptyState emoji="📭" title="Aktuell keine Anzeigen online" />
      )}
    </div>
  );
}
