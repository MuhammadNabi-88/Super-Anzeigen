import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";
import { useAsync } from "../hooks/useAsync";
import { getCategoryPath } from "../data/categories";
import {
  countActiveListings,
  getListing,
  incrementView,
} from "../services/listingsService";
import { shortId } from "../utils/format";
import Breadcrumbs from "../components/common/Breadcrumbs";
import Spinner from "../components/common/Spinner";
import EmptyState from "../components/common/EmptyState";
import Button from "../components/common/Button";
import ImageGallery from "../components/detail/ImageGallery";
import ListingHeader from "../components/detail/ListingHeader";
import SpecsTable from "../components/detail/SpecsTable";
import SellerCard from "../components/detail/SellerCard";
import ContactPanel from "../components/detail/ContactPanel";
import MessageForm from "../components/detail/MessageForm";
import SafetyBox from "../components/detail/SafetyBox";
import RelatedFeed from "../components/detail/RelatedFeed";
import MobileActionBar from "../components/detail/MobileActionBar";
import OwnerPanel from "../components/detail/OwnerPanel";

export default function ListingDetailPage({ params }) {
  const { user, loading: authLoading } = useAuth();
  const { data, loading, reload } = useAsync(
    () => getListing(params.id),
    [params.id],
  );
  const listing = data?.data;
  const [views, setViews] = useState(null);
  const viewsFor = useRef(null);
  const seller = useAsync(
    () =>
      listing
        ? countActiveListings(listing.user_id)
        : Promise.resolve(undefined),
    [listing?.user_id],
  );
  usePageTitle(listing?.title);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params.id]); // immer oben starten

  // Aufrufe (1/2): Zahl aus der Datenbank übernehmen. Der Zähler wächst nur, deshalb nie auf einen älteren Wert zurücksetzen
  useEffect(() => {
    if (!listing) return;
    const same = viewsFor.current === listing.id;
    viewsFor.current = listing.id;
    setViews((v) =>
      same
        ? Math.max(v ?? 0, listing.view_count ?? 0)
        : (listing.view_count ?? 0),
    );
  }, [listing?.id, listing?.view_count]); // eslint-disable-line react-hooks/exhaustive-deps

  // Aufrufe (2/2): pro Besucher-Sitzung einmal hochzählen (Besitzer zählen nicht).
  // Erst starten, wenn der Login-Status bekannt ist, damit der Besitzer sicher erkannt wird.
  useEffect(() => {
    if (!listing || authLoading) return;
    const key = `sa-viewed-${listing.id}`;
    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem(key));
    } catch {
      /* ohne Speicher: einfach zählen */
    }
    if (
      !["active", "reserved"].includes(listing.status) ||
      user?.id === listing.user_id ||
      seen
    )
      return;
    try {
      sessionStorage.setItem(key, "1");
    } catch {
      /* egal */
    }
    incrementView(listing.id).then(({ count, error }) => {
      if (error || count === null) {
        try {
          sessionStorage.removeItem(key);
        } catch {
          /* egal */
        } // Fehlgeschlagen: beim nächsten Mal erneut versuchen
        return;
      }
      setViews((v) => Math.max(v ?? 0, count));
    });
  }, [listing?.id, user?.id, authLoading]); // eslint-disable-line react-hooks/exhaustive-deps

  if (loading && !listing) return <Spinner fullPage />;
  if (!listing) {
    return (
      <div className="container page">
        <EmptyState
          emoji="🕵️"
          title="Anzeige nicht gefunden"
          text={
            data?.error
              ? `Fehler: ${data.error.message}`
              : "Sie wurde vielleicht gelöscht oder ist nicht mehr online."
          }
          action={<Button to="/s">Weitere Anzeigen ansehen</Button>}
        />
      </div>
    );
  }

  const path = getCategoryPath(listing.category_slug);
  const crumbs = [
    { label: "Start", to: "/" },
    ...path.map((c, i) => ({ label: c.name, to: `/s?kategorie=${c.slug}` })),
    { label: listing.title },
  ];
  const own = user?.id === listing.user_id;

  return (
    <div className="container page dpage">
      <Breadcrumbs items={crumbs} />
      {own && <OwnerPanel listing={listing} views={views} onChanged={reload} />}

      {/* Bühne: Infos links, großes Bild rechts (mobil: Bild oben) */}
      <section className="stage" aria-label="Anzeige">
        <div className="stage__media">
          <ImageGallery
            key={listing.id}
            images={listing.images}
            title={listing.title}
          />
        </div>
        <div className="stage__panel">
          <ListingHeader
            listing={listing}
            views={views}
            onViews={setViews}
            path={path}
          />
          <SellerCard seller={listing.profiles} activeCount={seller.data} />
          <ContactPanel listing={listing} />
          <SafetyBox />
        </div>
      </section>

      <div className="dbody">
        <section className="card detail-block dbody__desc">
          <h2 className="detail-block__title">Beschreibung</h2>
          <p className="desc">{listing.description}</p>
        </section>
        <SpecsTable listing={listing} />
        <MessageForm listing={listing} />
      </div>

      <RelatedFeed listing={listing} />
      <MobileActionBar listing={listing} />
    </div>
  );
}
