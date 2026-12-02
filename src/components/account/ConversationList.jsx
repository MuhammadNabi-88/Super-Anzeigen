import { Link } from "../../router";
import { useAuth } from "../../context/AuthContext";
import { formatDate, formatPrice } from "../../utils/format";
import { useUnread } from "../../hooks/useUnreadCount";
import Avatar from "../common/Avatar";

export default function ConversationList({ conversations, activeId }) {
  const { user } = useAuth();
  const { byConv } = useUnread();
  return (
    <ul className="convlist">
      {conversations.map((c) => {
        const unread = byConv[c.id] || 0;
        const other = c.buyer_id === user.id ? c.seller : c.buyer;
        return (
          <li key={c.id}>
            <Link
              to={`/nachrichten/${c.id}`}
              className={`conv ${activeId === c.id ? "is-active" : ""} ${unread ? "is-unread" : ""}`}
            >
              {/* <Avatar name={other?.display_name} src={other?.avatar_url} size={44} /> */}
              <span className="conv__thumb">
                {c.listing?.cover ? (
                  <img src={c.listing.cover} alt="" loading="lazy" />
                ) : (
                  <Avatar
                    name={other?.display_name}
                    src={other?.avatar_url}
                    size={52}
                  />
                )}
              </span>
              <div className="conv__text">
                <strong>{other?.display_name || "Nutzer"}</strong>
                <span className="conv__title">
                  {c.listing?.title || "Gelöschte Anzeige"}
                </span>
                <span className="muted small">
                  {c.listing
                    ? formatPrice(c.listing.price, c.listing.price_type)
                    : ""}{" "}
                  {formatDate(c.last_message_at)}
                </span>
              </div>
              {unread > 0 && (
                <span
                  className="conv__badge"
                  aria-label={`${unread} ungelesen`}
                >
                  {unread > 9 ? "9+" : unread}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
