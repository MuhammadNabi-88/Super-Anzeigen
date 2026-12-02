import { useEffect, useRef } from "react";
import { Link } from "../../router";
import { getCategoryPath } from "../../data/categories";
import { useRelatedFeed } from "../../hooks/useRelatedFeed";
import Button from "../common/Button";
import FeedCard from "../listings/FeedCard";

const FEATURE_EVERY = 7; // jede 7. Anzeige mit Foto wird als große Bildkarte gezeigt (die erste immer)

// Endlos-Feed unter der Detailseite: erst Anzeigen aus derselben Kategorie, dann der Hauptkategorie, dann alles andere.
export default function RelatedFeed({ listing }) {
  const { items, loading, done, error, loadMore } = useRelatedFeed(listing);
  const sentinel = useRef(null);
  const path = getCategoryPath(listing.category_slug);
  const cat = path[path.length - 1];
  const top = path[0];

  // Nachladen, kurz bevor das Ende der Liste ins Bild kommt
  useEffect(() => {
    const el = sentinel.current;
    if (!el || done || error || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries[0].isIntersecting && loadMore(),
      { rootMargin: "800px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [loadMore, done, error, items.length]);

  return (
    <section className="feed" aria-labelledby="feed-title">
      <header className="feed__head">
        <div>
          <p className="feed__kicker">Weiter stöbern</p>
          <h2 id="feed-title" className="feed__title">
            Mehr, das dir gefallen könnte
          </h2>
          {cat && (
            <p className="muted">
              Zuerst passend zu „{cat.name}“, danach immer weiter.
            </p>
          )}
        </div>
        <nav className="feed__links" aria-label="Direkt weiter zu">
          {cat && (
            <Link to={`/s?kategorie=${cat.slug}`} className="feed__link">
              Alle in {cat.name}
            </Link>
          )}
          {top && cat && top.slug !== cat.slug && (
            <Link to={`/s?kategorie=${top.slug}`} className="feed__link">
              Alles aus {top.name}
            </Link>
          )}
          {listing.city && (
            <Link
              to={`/s?ort=${encodeURIComponent(listing.city)}`}
              className="feed__link"
            >
              Anzeigen in {listing.city}
            </Link>
          )}
        </nav>
      </header>

      <div className="feed__grid">
        {items.map((l, i) => (
          <FeedCard
            key={l.id}
            listing={l}
            feature={Boolean(l.cover) && i % FEATURE_EVERY === 0}
          />
        ))}
        {loading &&
          Array.from({ length: 4 }, (_, i) => (
            <div
              key={`sk${i}`}
              className="fcard fcard--skeleton"
              aria-hidden="true"
            >
              <div className="skeleton skeleton--img" />
              <div className="skeleton-lines">
                <div className="skeleton" style={{ width: "85%" }} />
                <div className="skeleton" style={{ width: "55%" }} />
              </div>
            </div>
          ))}
      </div>

      <div ref={sentinel} className="feed__status" aria-live="polite">
        {error && (
          <>
            <p className="alert alert--error">
              Weitere Anzeigen konnten nicht geladen werden.
            </p>
            <Button variant="secondary" onClick={loadMore}>
              Erneut versuchen
            </Button>
          </>
        )}
        {!error && !done && !loading && (
          <Button variant="secondary" onClick={loadMore}>
            Mehr Anzeigen laden
          </Button>
        )}
        {done && (
          <div className="feed__end">
            <p>
              <strong>
                {items.length
                  ? "Das war's für jetzt."
                  : "Noch keine weiteren Anzeigen."}
              </strong>
            </p>
            <p className="muted">
              {items.length
                ? "Du hast alle passenden Anzeigen gesehen."
                : "Schau später noch einmal vorbei oder stöbere in allen Anzeigen."}
            </p>
            <div className="row">
              {items.length > 0 && (
                <Button
                  variant="secondary"
                  icon="up"
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                >
                  Nach oben
                </Button>
              )}
              <Button to={cat ? `/s?kategorie=${cat.slug}` : "/s"}>
                {cat ? `Alle in ${cat.name}` : "Alle Anzeigen"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
