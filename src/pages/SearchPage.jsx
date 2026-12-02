import { useState } from "react";
import { useRouter } from "../router";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAsync } from "../hooks/useAsync";
import { LIMITS } from "../config/site";
import { getCategoryName } from "../data/categories";
import { searchListings } from "../services/listingsService";
import FilterPanel from "../components/listings/FilterPanel";
import ActiveFilters from "../components/listings/ActiveFilters";
import SortSelect from "../components/listings/SortSelect";
import ViewToggle from "../components/listings/ViewToggle";
import ListingGrid from "../components/listings/ListingGrid";
import Pagination from "../components/common/Pagination";
import EmptyState from "../components/common/EmptyState";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";

const KEYS = [
  "q",
  "kategorie",
  "ort",
  "min",
  "max",
  "typ",
  "versand",
  "sort",
  "ansicht",
  "seite",
];

export default function SearchPage() {
  const { query, navigate } = useRouter();
  const [drawer, setDrawer] = useState(false);
  const v = Object.fromEntries(KEYS.map((k) => [k, query.get(k) || ""]));
  const page = Math.max(1, Number(v.seite) || 1);
  const view = v.ansicht === "grid" ? "grid" : "list";

  // Adresszeile aktualisieren; Filteränderung springt zurück auf Seite 1
  const setQuery = (patch, { keepPage = false } = {}) => {
    const next = new URLSearchParams(query);
    for (const [k, val] of Object.entries(patch)) {
      if (val === "" || val === undefined || val === null) next.delete(k);
      else next.set(k, val);
    }
    if (!keepPage) next.delete("seite");
    navigate(`/s${next.toString() ? `?${next}` : ""}`, {
      replace: true,
      scroll: false,
    });
  };

  const { data, loading } = useAsync(
    () =>
      searchListings({
        q: v.q,
        category: v.kategorie,
        city: v.ort,
        minPrice: v.min,
        maxPrice: v.max,
        offerType: v.typ,
        shipping: Boolean(v.versand),
        sort: v.sort || "neu",
        page,
      }),
    [v.q, v.kategorie, v.ort, v.min, v.max, v.typ, v.versand, v.sort, page],
  );

  const items = data?.data || [];
  const total = data?.count || 0;
  const title = v.q
    ? `„${v.q}“`
    : v.kategorie
      ? getCategoryName(v.kategorie)
      : "Alle Anzeigen";
  usePageTitle(`${title}${v.ort ? ` in ${v.ort}` : ""}`);

  const filterPanel = <FilterPanel values={v} onChange={setQuery} />;

  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: "Start", to: "/" }, { label: title }]} />
      <div className="search">
        <aside className="search__filters" aria-label="Filter">
          {filterPanel}
        </aside>
        <section className="search__results">
          <div className="search__head">
            <div>
              <h1 className="search__title">
                {title}
                {v.ort ? ` in ${v.ort}` : ""}
              </h1>
              <p className="muted" aria-live="polite">
                {loading
                  ? "Suche läuft …"
                  : `${total.toLocaleString("de-DE")} ${total === 1 ? "Anzeige" : "Anzeigen"}`}
              </p>
            </div>
            <div className="row search__tools">
              <Button
                variant="secondary"
                size="sm"
                icon="filter"
                className="search__filterbtn"
                onClick={() => setDrawer(true)}
              >
                Filter
              </Button>
              <SortSelect
                value={v.sort || "neu"}
                onChange={(sort) => setQuery({ sort })}
              />
              <ViewToggle
                value={view}
                onChange={(ansicht) =>
                  setQuery({ ansicht }, { keepPage: true })
                }
              />
            </div>
          </div>
          <ActiveFilters values={v} onChange={setQuery} />
          {!loading && items.length === 0 ? (
            <EmptyState
              emoji="🔍"
              title="Keine Anzeigen gefunden"
              text="Versuche andere Suchbegriffe, einen größeren Ort oder entferne Filter."
              action={
                <Button variant="secondary" to="/s">
                  Filter zurücksetzen
                </Button>
              }
            />
          ) : (
            <ListingGrid
              listings={items}
              loading={loading}
              view={view}
              skeletons={6}
            />
          )}
          <Pagination
            page={page}
            totalPages={Math.ceil(total / LIMITS.pageSize)}
            onChange={(p) => {
              setQuery({ seite: p }, { keepPage: true });
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        </section>
      </div>
      {drawer && (
        <Modal title="Filter" onClose={() => setDrawer(false)} wide>
          {filterPanel}
          <div className="modal__actions">
            <Button onClick={() => setDrawer(false)}>
              {total} Ergebnisse anzeigen
            </Button>
          </div>
        </Modal>
      )}
    </div>
  );
}
