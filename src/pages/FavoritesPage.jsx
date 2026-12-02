import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAsync } from "../hooks/useAsync";
import { listFavoriteListings } from "../services/favoritesService";
import ListingGrid from "../components/listings/ListingGrid";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";

export default function FavoritesPage() {
  const { user } = useAuth();
  const { ids } = useFavorites();
  usePageTitle("Merkliste");
  const { data, loading } = useAsync(
    () => listFavoriteListings(user.id),
    [user.id],
  );
  const items = (data?.data || []).filter((l) => ids.has(l.id));
  return (
    <div className="container page">
      <h1 className="page-title">Merkliste</h1>
      {loading ? (
        <Spinner />
      ) : items.length === 0 ? (
        <EmptyState
          emoji="💙"
          title="Deine Merkliste ist leer"
          text="Tippe auf das Herz bei einer Anzeige, um sie hier zu speichern."
          action={<Button to="/s">Anzeigen entdecken</Button>}
        />
      ) : (
        <ListingGrid listings={items} />
      )}
    </div>
  );
}
