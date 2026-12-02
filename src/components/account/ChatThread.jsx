import Icon from "../common/Icon";
import Avatar from "../common/Avatar";
import { formatPrice } from "../../utils/format";
import { useEffect, useRef, useState } from "react";
import { Link } from "../../router";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { LIMITS } from "../../config/site";
import {
  getMessages,
  markRead,
  sendMessage,
  subscribeToMessages,
} from "../../services/messagesService";
import { formatDate } from "../../utils/format";
import Spinner from "../common/Spinner";
import Button from "../common/Button";
import SafetyBox from "../detail/SafetyBox";

export default function ChatThread({ conversation }) {
  const { user } = useAuth();
  const toast = useToast();
  const [messages, setMessages] = useState(null);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  const convId = conversation.id;
  const other =
    conversation.buyer_id === user.id
      ? conversation.seller
      : conversation.buyer;

  useEffect(() => {
    let alive = true;
    getMessages(convId).then(({ data }) => alive && setMessages(data || []));
    markRead(convId);
    const off = subscribeToMessages(convId, (msg) => {
      setMessages((m) =>
        m && m.some((x) => x.id === msg.id) ? m : [...(m || []), msg],
      );
      if (msg.sender_id !== user.id) markRead(convId);
    });
    return () => {
      alive = false;
      off();
    };
  }, [convId, user.id]);

  useEffect(() => {
    end.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setBusy(true);
    const { data, error } = await sendMessage(convId, user.id, text);
    setBusy(false);
    if (error) return toast.error("Nachricht konnte nicht gesendet werden.");
    setMessages((m) => (m.some((x) => x.id === data.id) ? m : [...m, data]));
    setText("");
  };

  return (
    <div className="thread">
      {/* <header className="thread__head">
        <div>
          <strong>{other?.display_name || "Nutzer"}</strong>
          {conversation.listing && <p className="small"><Link to={`/anzeige/${conversation.listing.id}`}>{conversation.listing.title}</Link></p>}
        </div>
      </header> */}
      <header className="thread__head">
        {conversation.listing ? (
          <Link
            to={`/anzeige/${conversation.listing.id}`}
            className="thread__ad"
            aria-label={`Zur Anzeige: ${conversation.listing.title}`}
          >
            <span className="thread__thumb">
              {conversation.listing.cover ? (
                <img src={conversation.listing.cover} alt="" />
              ) : (
                <Icon name="image" size={22} />
              )}
            </span>
            <span className="thread__adtext">
              <strong>{conversation.listing.title}</strong>
              <span className="thread__price">
                {formatPrice(
                  conversation.listing.price,
                  conversation.listing.price_type,
                )}
              </span>
              <span className="thread__go">
                Zur Anzeige zurück <Icon name="right" size={14} />
              </span>
            </span>
          </Link>
        ) : (
          <p className="muted small">Diese Anzeige ist nicht mehr online.</p>
        )}
        <div className="thread__who">
          <Avatar
            name={other?.display_name}
            src={other?.avatar_url}
            size={36}
          />
          <span className="small muted">
            Chat mit <strong>{other?.display_name || "Nutzer"}</strong>
          </span>
        </div>
      </header>
      <div className="thread__body" aria-live="polite">
        {messages === null ? (
          <Spinner />
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={`bubble ${m.sender_id === user.id ? "bubble--me" : ""}`}
            >
              <p>{m.body}</p>
              <span>{formatDate(m.created_at)}</span>
            </div>
          ))
        )}
        <div ref={end} />
      </div>
      <SafetyBox />
      <form className="thread__form" onSubmit={send}>
        <label className="sr-only" htmlFor="chat-text">
          Nachricht
        </label>
        <input
          id="chat-text"
          className="input"
          placeholder="Nachricht schreiben …"
          maxLength={LIMITS.messageMax}
          value={text}
          onChange={(e) => setText(e.target.value)}
          autoComplete="off"
        />
        <Button type="submit" icon="send" loading={busy} aria-label="Senden">
          Senden
        </Button>
      </form>
    </div>
  );
}
