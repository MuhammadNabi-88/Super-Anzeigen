import { useEffect, useRef, useState } from "react";
import Icon from "../common/Icon";
import Lightbox from "./Lightbox";

// Bildergalerie: große Ansicht, Pfeile, Wischen, Miniaturen, Vollbild
export default function ImageGallery({ images, title }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const touchX = useRef(null);
  const n = images.length;
  const go = (d) => setIndex((i) => (i + d + n) % n);
  useEffect(() => {
    setIndex(0);
  }, [images[0]?.url]); // neue Anzeige = wieder Bild 1

  if (!n) {
    return (
      <div className="gallery gallery--empty">
        <Icon name="image" size={48} />
        <p>Zu dieser Anzeige gibt es kein Foto.</p>
      </div>
    );
  }

  const onKey = (e) => {
    if (open) return; // Vollbild steuert die Pfeiltasten selbst
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "Enter") setOpen(true);
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
  };

  return (
    <div className="gallery">
      <div
        className="gallery__stage"
        tabIndex={0}
        role="group"
        aria-roledescription="Karussell"
        aria-label={`Bilder zu ${title}`}
        onKeyDown={onKey}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
        onClick={() => setOpen(true)}
      >
        <div
          className="gallery__bg"
          style={{ backgroundImage: `url(${images[index].url})` }}
          aria-hidden="true"
        />
        <img
          className="gallery__img"
          src={images[index].url}
          alt={`${title}, Bild ${index + 1} von ${n}`}
        />
        {n > 1 && (
          <>
            <button
              className="gallery__nav gallery__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              aria-label="Vorheriges Bild"
            >
              <Icon name="left" size={22} />
            </button>
            <button
              className="gallery__nav gallery__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              aria-label="Nächstes Bild"
            >
              <Icon name="right" size={22} />
            </button>
          </>
        )}
        <span className="gallery__count">
          <Icon name="camera" size={14} /> {index + 1}/{n}
        </span>
      </div>
      {n > 1 && (
        <ul className="gallery__thumbs">
          {images.map((im, i) => (
            <li key={im.url}>
              <button
                className={i === index ? "is-active" : ""}
                onClick={() => setIndex(i)}
                aria-label={`Bild ${i + 1} anzeigen`}
                aria-current={i === index}
              >
                <img src={im.url} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && (
        <Lightbox
          images={images}
          index={index}
          title={title}
          onIndex={setIndex}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
