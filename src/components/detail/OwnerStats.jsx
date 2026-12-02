import { useAsync } from "../../hooks/useAsync";
import { getListingStats } from "../../services/listingsService";
import { Link } from "../../router";
import Icon from "../common/Icon";

const daysLeft = (iso) =>
  iso
    ? Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 86400000))
    : null;

// Vier Kennzahlen: Aufrufe (live), Merkliste, Nachrichten, Restlaufzeit
export default function OwnerStats({ listing, views }) {
  const { data } = useAsync(
    () => getListingStats(listing.id),
    [listing.id, listing.expires_at],
  );
  const s = data?.data;
  const left = daysLeft(listing.expires_at);
  const tiles = [
    {
      icon: "eye",
      label: "Aufrufe",
      value: (views ?? s?.views ?? listing.view_count ?? 0).toLocaleString(
        "de-DE",
      ),
      note: "live",
    },
    {
      icon: "heart",
      label: "Auf Merklisten",
      value: Number(s?.favorites ?? 0).toLocaleString("de-DE"),
    },
    {
      icon: "message",
      label: "Unterhaltungen",
      value: Number(s?.conversations ?? 0).toLocaleString("de-DE"),
      to: "/nachrichten",
    },
    ...(left === null
      ? []
      : [
          {
            icon: "tag",
            label: "Läuft noch",
            value: `${left} ${left === 1 ? "Tag" : "Tage"}`,
            note: `bis ${new Date(listing.expires_at).toLocaleDateString("de-DE")}`,
          },
        ]),
  ];
  return (
    <ul className="ostats">
      {tiles.map((t) => {
        const inner = (
          <>
            <span className="ostats__icon">
              <Icon name={t.icon} size={18} />
            </span>
            <span className="ostats__value">{t.value}</span>
            <span className="ostats__label">
              {t.label}
              {t.note && <em> · {t.note}</em>}
            </span>
          </>
        );
        return (
          <li key={t.label}>
            {t.to ? (
              <Link to={t.to} className="ostat">
                {inner}
              </Link>
            ) : (
              <div className="ostat">{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
