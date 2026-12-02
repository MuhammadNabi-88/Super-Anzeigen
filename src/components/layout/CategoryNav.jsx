import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useRouter } from "../../router";
import { CATEGORIES } from "../../data/categories";
import Icon from "../common/Icon";

export default function CategoryNav() {
  const { path, query } = useRouter();
  const active = path === "/s" ? query.get("kategorie") : null;
  const listRef = useRef(null);
  const [edge, setEdge] = useState({ left: false, right: false });

  const update = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    setEdge({
      left: el.scrollLeft > 4,
      right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    const el = listRef.current;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scroll = (dir) =>
    listRef.current.scrollBy({
      left: dir * listRef.current.clientWidth * 0.7,
      behavior: "smooth",
    });

  return (
    <nav className="catnav" aria-label="Kategorien">
      <div className="container catnav__wrap">
        {edge.left && (
          <button
            type="button"
            className="catnav__arrow catnav__arrow--left"
            aria-label="Nach links"
            onClick={() => scroll(-1)}
          >
            <Icon name="left" size={18} />
          </button>
        )}
        <ul className="catnav__list" ref={listRef}>
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link
                to={`/s?kategorie=${c.slug}`}
                className={`catnav__item ${active === c.slug ? "is-active" : ""}`}
              >
                <span aria-hidden="true">{c.icon}</span> {c.name}
              </Link>
            </li>
          ))}
        </ul>
        {edge.right && (
          <button
            type="button"
            className="catnav__arrow catnav__arrow--right"
            aria-label="Nach rechts"
            onClick={() => scroll(1)}
          >
            <Icon name="right" size={18} />
          </button>
        )}
      </div>
    </nav>
  );
}
