import { Link } from "../../router";
import { useAuth } from "../../context/AuthContext";
import { useUnreadCount } from "../../hooks/useUnreadCount";
import Logo from "../common/Logo";
import Button from "../common/Button";
import Icon from "../common/Icon";
import HeaderSearch from "./HeaderSearch";
import CategoryNav from "./CategoryNav";
import UserMenu from "./UserMenu";

export default function Header() {
  const { user, loading } = useAuth();
  const unread = useUnreadCount();

  return (
    <header className="site-header">
      <div className="container site-header__top">
        <Link
          to="/"
          className="site-header__logo"
          aria-label="SuperAnzeigen Startseite"
        >
          <Logo />
        </Link>
        <nav className="site-header__actions" aria-label="Hauptmenü">
          <Button
            to="/inserieren"
            icon="plus"
            size="md"
            className="site-header__sell"
          >
            Inserieren
          </Button>
          <Link
            to="/merkliste"
            className="icon-btn site-header__icon"
            aria-label="Merkliste"
          >
            <Icon name="heart" />
          </Link>
          <Link
            to="/nachrichten"
            className="icon-btn site-header__icon"
            aria-label={
              unread ? `Nachrichten, ${unread} ungelesen` : "Nachrichten"
            }
          >
            <Icon name="message" />
            {unread > 0 && (
              <span className="dot-badge">{unread > 9 ? "9+" : unread}</span>
            )}
          </Link>
          {user ? (
            <UserMenu />
          ) : (
            !loading && (
              <Button to="/anmelden" variant="secondary" size="md">
                Anmelden
              </Button>
            )
          )}
        </nav>
      </div>
      <div className="site-header__band">
        <div className="container site-header__search">
          <HeaderSearch />
        </div>
      </div>
      <CategoryNav />
    </header>
  );
}
