import Icon from "./Icon";

function pagesToShow(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, page, page - 1, page + 1]);
  const list = [...set]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);
  const out = [];
  list.forEach((n, i) => {
    if (i > 0 && n - list[i - 1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  return (
    <nav className="pagination" aria-label="Seiten">
      <button
        className="page-btn"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        aria-label="Vorherige Seite"
      >
        <Icon name="left" size={18} />
      </button>
      {pagesToShow(page, totalPages).map((n, i) =>
        n === "…" ? (
          <span key={`e${i}`} className="page-gap">
            …
          </span>
        ) : (
          <button
            key={n}
            className={`page-btn ${n === page ? "is-active" : ""}`}
            aria-current={n === page ? "page" : undefined}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ),
      )}
      <button
        className="page-btn"
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
        aria-label="Nächste Seite"
      >
        <Icon name="right" size={18} />
      </button>
    </nav>
  );
}
