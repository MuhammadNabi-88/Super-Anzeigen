import { useRef } from "react";
import { getTopListings } from "../../services/listingsService";
import { useAsync } from "../../hooks/useAsync";
import ListingCard from "../listings/ListingCard";
import Icon from "../common/Icon";

export default function TopListings() {
  const { data } = useAsync(() => getTopListings(12), []);
  const track = useRef(null);
  const items = data?.data || [];
  if (!items.length) return null;
  const scroll = (dir) =>
    track.current?.scrollBy({ left: dir * 480, behavior: "smooth" });
  return (
    <section className="section section--tint">
      <div className="container">
        <div className="row row--between">
          <h2>★ TOP-Anzeigen</h2>
          <div className="row">
            <button
              className="icon-btn carousel-btn"
              onClick={() => scroll(-1)}
              aria-label="Zurück"
            >
              <Icon name="left" />
            </button>
            <button
              className="icon-btn carousel-btn"
              onClick={() => scroll(1)}
              aria-label="Weiter"
            >
              <Icon name="right" />
            </button>
          </div>
        </div>
        <div className="carousel" ref={track}>
          {items.map((l) => (
            <div key={l.id} className="carousel__item">
              <ListingCard listing={l} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
