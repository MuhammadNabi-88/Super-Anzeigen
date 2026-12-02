import { useState } from "react";
import { useRouter } from "../../router";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { LIMITS } from "../../config/site";
import { startConversation } from "../../services/messagesService";
import Button from "../common/Button";

const QUICK = [
  "Ist der Artikel noch verfügbar?",
  "Ist der Preis verhandelbar?",
  "Wann kann ich ihn ansehen?",
];

export default function MessageForm({ listing }) {
  const { user } = useAuth();
  const { navigate, path } = useRouter();
  const toast = useToast();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  if (user?.id === listing.user_id) return null;

  const submit = async (e) => {
    e.preventDefault();
    if (!user) return navigate(`/anmelden?weiter=${encodeURIComponent(path)}`);
    if (!text.trim()) return;
    setBusy(true);
    const { data, error } = await startConversation({
      listingId: listing.id,
      sellerId: listing.user_id,
      buyerId: user.id,
      body: text,
    });
    setBusy(false);
    if (error)
      return toast.error("Die Nachricht konnte nicht gesendet werden.");
    toast.success("Nachricht gesendet.");
    navigate(`/nachrichten/${data.id}`);
  };

  return (
    <form className="card msgform dbody__msg" id="nachricht" onSubmit={submit}>
      <h2 className="detail-block__title">Nachricht schreiben</h2>
      {listing.status === "reserved" && (
        <p className="alert alert--info">
          Diese Anzeige ist aktuell reserviert. Du kannst trotzdem schreiben,
          falls der Verkauf nicht klappt.
        </p>
      )}
      <div className="chips">
        {QUICK.map((q) => (
          <button
            type="button"
            key={q}
            className="chip"
            onClick={() => setText(q)}
          >
            {q}
          </button>
        ))}
      </div>
      <label className="sr-only" htmlFor="msg-text">
        Deine Nachricht
      </label>
      <textarea
        id="msg-text"
        className="textarea"
        placeholder="Hallo, ich interessiere mich für deine Anzeige …"
        maxLength={LIMITS.messageMax}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div className="row row--between">
        <span className="muted small">Teile keine Passwörter oder Codes.</span>
        <Button type="submit" icon="send" loading={busy}>
          {user ? "Nachricht senden" : "Anmelden & schreiben"}
        </Button>
      </div>
    </form>
  );
}
