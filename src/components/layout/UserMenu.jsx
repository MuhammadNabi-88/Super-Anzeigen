import { useEffect, useRef, useState } from "react";
import { Link } from "../../router";
import { useAuth } from "../../context/AuthContext";
import { userName } from "../../utils/user";
import Avatar from "../common/Avatar";
import Icon from "../common/Icon";

export default function UserMenu() {
  const { user, profile, isAdmin, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const name = userName(user, profile);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !ref.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const Item = ({ to, icon, children }) => (
    <Link to={to} className="umenu__item" onClick={() => setOpen(false)}>
      <Icon name={icon} size={18} /> {children}
    </Link>
  );

  return (
    <div className="umenu" ref={ref}>
      <button
        className="umenu__btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
      >
        <Avatar name={name} src={profile?.avatar_url} size={34} />
        <span className="umenu__name">Meins</span>
        <Icon name="down" size={16} />
      </button>
      {open && (
        <div className="umenu__panel" role="menu">
          <div className="umenu__who">
            <strong>{name}</strong>
            <span className="muted small">{user.email || user.phone}</span>
          </div>
          <Item to="/meine-anzeigen" icon="tag">
            Meine Anzeigen
          </Item>
          <Item to="/merkliste" icon="heart">
            Merkliste
          </Item>
          <Item to="/nachrichten" icon="message">
            Nachrichten
          </Item>
          <Item to="/einstellungen" icon="settings">
            Einstellungen
          </Item>
          {isAdmin && (
            <Item to="/admin" icon="shield">
              Admin
            </Item>
          )}
          <button
            className="umenu__item"
            onClick={() => {
              setOpen(false);
              signOut();
            }}
          >
            <Icon name="logout" size={18} /> Abmelden
          </button>
        </div>
      )}
    </div>
  );
}
