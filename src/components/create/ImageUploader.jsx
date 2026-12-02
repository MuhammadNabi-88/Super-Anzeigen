import { useEffect, useRef, useState } from "react";
import { LIMITS } from "../../config/site";
import { validateImage } from "../../utils/image";
import Icon from "../common/Icon";

// items: [{ id, url, file?, existingId?, path? }]  – die Reihenfolge ist die Anzeige-Reihenfolge, Bild 1 = Titelbild
export default function ImageUploader({ items, onChange, disabled }) {
  const input = useRef(null);
  const [drag, setDrag] = useState(false);
  const [messages, setMessages] = useState([]);
  const itemsRef = useRef(items);
  useEffect(() => {
    itemsRef.current = items;
  }, [items]);
  useEffect(
    () => () =>
      itemsRef.current.forEach((i) => i.file && URL.revokeObjectURL(i.url)),
    [],
  );

  const free = LIMITS.maxImages - items.length;

  const addFiles = (fileList) => {
    const files = [...fileList];
    const errors = [];
    const ok = [];
    for (const f of files) {
      const err = validateImage(f);
      if (err) errors.push(`${f.name}: ${err}`);
      else if (ok.length < free)
        ok.push({
          id: crypto.randomUUID(),
          url: URL.createObjectURL(f),
          file: f,
        });
      else if (!errors.some((e) => e.startsWith("Maximal")))
        errors.push(`Maximal ${LIMITS.maxImages} Fotos pro Anzeige.`);
    }
    setMessages(errors);
    if (ok.length) onChange([...items, ...ok]);
  };

  const remove = (id) => {
    const it = items.find((i) => i.id === id);
    if (it?.file) URL.revokeObjectURL(it.url);
    onChange(items.filter((i) => i.id !== id));
  };
  const move = (index, d) => {
    const next = [...items];
    const j = index + d;
    if (j < 0 || j >= next.length) return;
    [next[index], next[j]] = [next[j], next[index]];
    onChange(next);
  };
  const makeCover = (index) => {
    const next = [...items];
    next.unshift(next.splice(index, 1)[0]);
    onChange(next);
  };

  return (
    <div className="uploader">
      <div
        className={`uploader__drop ${drag ? "is-drag" : ""} ${free <= 0 ? "is-full" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          if (!disabled && free > 0) addFiles(e.dataTransfer.files);
        }}
      >
        <Icon name="upload" size={28} />
        <p>
          <strong>Fotos hierher ziehen</strong> oder
        </p>
        <button
          type="button"
          className="btn btn--secondary btn--md"
          disabled={disabled || free <= 0}
          onClick={() => input.current?.click()}
        >
          <Icon name="camera" size={18} /> Fotos auswählen
        </button>
        <input
          ref={input}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <p className="muted small">
          {items.length} von {LIMITS.maxImages} Fotos · JPG, PNG oder WebP · das
          erste Foto ist das Titelbild
        </p>
      </div>

      {messages.length > 0 && (
        <ul className="uploader__errors" role="alert">
          {messages.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      )}

      {items.length > 0 && (
        <ul className="uploader__grid">
          {items.map((it, i) => (
            <li key={it.id} className="uthumb">
              <img src={it.url} alt={`Foto ${i + 1}`} />
              {i === 0 && <span className="uthumb__cover">Titelbild</span>}
              <button
                type="button"
                className="uthumb__remove"
                onClick={() => remove(it.id)}
                aria-label={`Foto ${i + 1} entfernen`}
              >
                <Icon name="close" size={16} />
              </button>
              <div className="uthumb__tools">
                <button
                  type="button"
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  aria-label="Nach vorne"
                >
                  <Icon name="left" size={16} />
                </button>
                {i > 0 && (
                  <button
                    type="button"
                    onClick={() => makeCover(i)}
                    aria-label="Als Titelbild festlegen"
                  >
                    <Icon name="star" size={16} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => move(i, 1)}
                  disabled={i === items.length - 1}
                  aria-label="Nach hinten"
                >
                  <Icon name="right" size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
