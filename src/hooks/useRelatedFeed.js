import { useCallback, useEffect, useRef, useState } from "react";
import { getRelatedListings } from "../services/listingsService";

const PAGE = 12;
const LAST_TIER = 2; // 0 gleiche Kategorie, 1 gleiche Hauptkategorie, 2 alles andere

// Endloses Nachladen passender Anzeigen. Wechselt automatisch die Stufe, wenn eine ausgeschöpft ist,
// zeigt nie dieselbe Anzeige zweimal und startet bei einer neuen Anzeige von vorn.
export function useRelatedFeed(listing) {
  const [state, setState] = useState({
    items: [],
    loading: false,
    done: false,
    error: null,
  });
  const listingRef = useRef(listing);
  listingRef.current = listing;
  const gen = useRef(0);
  const run = useRef({
    busy: false,
    done: false,
    tier: 0,
    page: 1,
    seen: new Set(),
  });

  const loadMore = useCallback(async () => {
    const r = run.current;
    if (r.busy || r.done) return;
    const myGen = gen.current;
    r.busy = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      let fresh = [];
      while (!fresh.length && !r.done) {
        const { data, error } = await getRelatedListings(listingRef.current, {
          tier: r.tier,
          page: r.page,
          pageSize: PAGE,
        });
        if (myGen !== gen.current) return; // Nutzer ist inzwischen woanders: Antwort verwerfen
        if (error) throw error;
        if (data.length < PAGE) {
          r.tier += 1;
          r.page = 1;
          if (r.tier > LAST_TIER) r.done = true;
        } else {
          r.page += 1;
        }
        fresh = data.filter((l) => !r.seen.has(l.id));
        fresh.forEach((l) => r.seen.add(l.id));
      }
      setState((s) => ({
        items: [...s.items, ...fresh],
        loading: false,
        done: r.done,
        error: null,
      }));
    } catch (error) {
      if (myGen === gen.current)
        setState((s) => ({ ...s, loading: false, error }));
    } finally {
      if (myGen === gen.current) r.busy = false;
    }
  }, []);

  useEffect(() => {
    gen.current += 1;
    run.current = {
      busy: false,
      done: false,
      tier: 0,
      page: 1,
      seen: new Set(),
    };
    setState({ items: [], loading: false, done: false, error: null });
    loadMore();
  }, [listing.id, loadMore]);

  return { ...state, loadMore };
}
