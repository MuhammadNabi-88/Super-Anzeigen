import { CHAT_DEMO, SAFETY_TIPS } from "../../data/aboutContent";

export default function ChatSafety() {
  return (
    <div className="about-chat">
      <h3 className="about-h3">Sicher chatten: Warnsignale erkennen</h3>
      <ul className="about-chat__log" aria-label="Beispiel-Chat">
        {CHAT_DEMO.map((m, i) => (
          <li
            key={i}
            className={`about-msg ${m.from === "buyer" ? "about-msg--buyer" : ""} ${m.flag ? "about-msg--flag" : ""}`}
          >
            <span className="about-msg__who">{m.who}</span>
            <span>{m.text}</span>
            {m.flag && <span className="about-msg__flag">Warnsignal: {m.flag}</span>}
          </li>
        ))}
      </ul>
      <ul className="about-tips">
        {SAFETY_TIPS.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
