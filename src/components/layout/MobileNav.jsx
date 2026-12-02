import { Link, useRouter } from "../../router";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";
import Icon from "../common/Icon";

export default function MobileNav() {
  const { path } = useRouter();
  const { user } = useAuth();
  const unread = useUnreadCount();
  const items = [
    { to: "/", icon: "home", label: "Start", match: (p) => p === "/" },
    { to: "/s", icon: "search", label: "Suche", match: (p) => p === "/s" },
    {
      to: "/inserieren",
      icon: "plus",
      label: "Inserieren",
      cta: true,
      match: (p) => p === "/inserieren",
    },
    {
      to: "/nachrichten",
      icon: "message",
      label: "Chat",
      badge: unread,
      match: (p) => p.startsWith("/nachrichten"),
    },
    {
      to: user ? "/meine-anzeigen" : "/anmelden",
      icon: "user",
      label: "Meins",
      match: (p) =>
        [
          "/meine-anzeigen",
          "/anmelden",
          "/merkliste",
          "/einstellungen",
        ].includes(p),
    },
  ];
  return (
    <nav className="mnav" aria-label="Navigation">
      {items.map((it) => (
        <Link
          key={it.label}
          to={it.to}
          className={`mnav__item ${it.cta ? "mnav__item--cta" : ""} ${it.match(path) ? "is-active" : ""}`}
        >
          <span className="mnav__icon">
            <Icon name={it.icon} size={it.cta ? 22 : 22} />
            {it.badge > 0 && (
              <span className="dot-badge">
                {it.badge > 9 ? "9+" : it.badge}
              </span>
            )}
          </span>
          <span>{it.label}</span>
        </Link>
      ))}
    </nav>
  );
}
