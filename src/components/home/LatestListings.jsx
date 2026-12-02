import { useCallback, useEffect, useState } from "react";
import { searchListings } from "../../services/listingsService";
import ListingGrid from "../listings/ListingGrid";
import EmptyState from "../common/EmptyState";
import Button from "../common/Button";

const PAGE = 12;

// Neueste Anzeigen mit "Mehr laden"
export default function LatestListings() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (next) => {
    setLoading(true);
    const res = await searchListings({ page: next, pageSize: PAGE });
    setLoading(false);
    if (res.error) return setError(res.error);
    setError(null);
    setItems((prev) => (next === 1 ? res.data : [...prev, ...res.data]));
    setTotal(res.count);
    setPage(next);
  }, []);

  useEffect(() => {
    load(1);
  }, [load]);

  return (
    <section className="section">
      <div className="container">
        <div className="row row--between">
          <h2>Neueste Anzeigen</h2>
          <Button to="/s" variant="ghost" size="sm">
            Alle ansehen
          </Button>
        </div>
        {error && (
          <p className="alert alert--error">
            Anzeigen konnten nicht geladen werden. Bitte prüfe deine
            Supabase-Verbindung.
          </p>
        )}
        {!error && !loading && items.length === 0 && (
          <EmptyState
            emoji="🌱"
            title="Noch keine Anzeigen"
            text="Sei der Erste und inseriere kostenlos."
            action={
              <Button to="/inserieren" icon="plus">
                Anzeige aufgeben
              </Button>
            }
          />
        )}
        <ListingGrid
          listings={items}
          loading={loading}
          skeletons={page === 0 ? 8 : 4}
        />
        {items.length < total && !loading && (
          <div className="more">
            <Button variant="secondary" onClick={() => load(page + 1)}>
              Mehr laden
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
