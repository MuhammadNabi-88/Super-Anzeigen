import { useEffect, useRef, useState } from "react";
import { subscribeToViews } from "../../services/listingsService";
import Icon from "../common/Icon";

// Auge + genaue Aufrufzahl. Aktualisiert sich live, wenn andere Besucher die Anzeige öffnen.
export default function ViewCounter({ listingId, views, onViews }) {
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(false);
  const prev = useRef(views);
  const ref = useRef(null);

  useEffect(() => subscribeToViews(listingId, onViews), [listingId, onViews]);

  useEffect(() => {
    if (prev.current !== undefined && views !== prev.current) {
      setPulse(true);
      const t = setTimeout(() => setPulse(false), 900);
      prev.current = views;
      return () => clearTimeout(t);
    }
    prev.current = views;
  }, [views]);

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

  const n = views ?? 0;
  return (
    <span className="vcount" ref={ref}>
      <button
        type="button"
        className={`vcount__btn ${pulse ? "is-pulse" : ""}`}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={`${n} Aufrufe. Details anzeigen`}
      >
        <Icon name="eye" size={16} />{" "}
        <span aria-live="polite">{n.toLocaleString("de-DE")}</span>
      </button>
      {open && (
        <span className="vcount__pop" role="dialog" aria-label="Aufrufe">
          <strong>
            {n.toLocaleString("de-DE")} {n === 1 ? "Aufruf" : "Aufrufe"}
          </strong>
          <span>
            Jeder Besucher wird pro Sitzung einmal gezählt. Deine eigenen
            Aufrufe zählen nicht. Die Zahl aktualisiert sich live.
          </span>
        </span>
      )}
    </span>
  );
}
