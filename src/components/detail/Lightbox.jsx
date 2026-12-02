import { useEffect } from "react";
import Icon from "../common/Icon";

export default function Lightbox({ images, index, title, onIndex, onClose }) {
  const n = images.length;
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % n);
      if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, n, onIndex, onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Bilder zu ${title}`}
      onClick={onClose}
    >
      <button
        className="lightbox__close icon-btn"
        onClick={onClose}
        aria-label="Schließen"
      >
        <Icon name="close" size={26} />
      </button>
      <img
        src={images[index].url}
        alt={`${title}, Bild ${index + 1} von ${n}`}
        onClick={(e) => e.stopPropagation()}
      />
      {n > 1 && (
        <>
          <button
            className="gallery__nav gallery__nav--prev"
            onClick={(e) => {
              e.stopPropagation();
              onIndex((index - 1 + n) % n);
            }}
            aria-label="Vorheriges Bild"
          >
            <Icon name="left" size={26} />
          </button>
          <button
            className="gallery__nav gallery__nav--next"
            onClick={(e) => {
              e.stopPropagation();
              onIndex((index + 1) % n);
            }}
            aria-label="Nächstes Bild"
          >
            <Icon name="right" size={26} />
          </button>
        </>
      )}
      <span className="lightbox__count">
        {index + 1} / {n}
      </span>
    </div>
  );
}
