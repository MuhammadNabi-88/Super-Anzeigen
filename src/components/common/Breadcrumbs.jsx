import { Link } from "../../router";

export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Brotkrumen">
      <ol>
        {items.map((it, i) => (
          <li key={i}>
            {it.to && i < items.length - 1 ? (
              <Link to={it.to}>{it.label}</Link>
            ) : (
              <span aria-current={i === items.length - 1 ? "page" : undefined}>
                {it.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
