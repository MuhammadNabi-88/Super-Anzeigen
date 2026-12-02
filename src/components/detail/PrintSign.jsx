import { useEffect } from "react";
import { createPortal } from "react-dom";
import { SITE } from "../../config/site";
import { formatPrice, shortId } from "../../utils/format";
import Logo from "../common/Logo";

// Verkaufsschild zum Ausdrucken (A4). Wird nur beim Drucken sichtbar, siehe @media print in detail.css.
export default function PrintSign({ listing, onDone }) {
  useEffect(() => {
    const done = () => onDone();
    window.addEventListener("afterprint", done);
    const t = setTimeout(() => window.print(), 200);
    return () => {
      clearTimeout(t);
      window.removeEventListener("afterprint", done);
    };
  }, [onDone]);

  const headline =
    listing.offer_type === "gesuch"
      ? "GESUCHT"
      : listing.price_type === "free"
        ? "ZU VERSCHENKEN"
        : "ZU VERKAUFEN";
  const price = formatPrice(listing.price, listing.price_type);
  const link = `${SITE.url || window.location.origin}/anzeige/${listing.id}`;

  return createPortal(
    <div className="print-sign">
      <p className="print-sign__headline">{headline}</p>
      <h1 className="print-sign__title">{listing.title}</h1>
      {price && listing.price_type !== "free" && (
        <p className="print-sign__price">{price}</p>
      )}
      <p className="print-sign__where">
        {listing.postal_code ? `${listing.postal_code} ` : ""}
        {listing.city}
      </p>
      <div className="print-sign__contact">
        {listing.contact_phone ? (
          <>
            <span>Telefon</span>
            <strong>{listing.contact_phone}</strong>
          </>
        ) : (
          <>
            <span>Kontakt über</span>
            <strong>{SITE.domain}</strong>
          </>
        )}
      </div>
      <p className="print-sign__link">{link}</p>
      <p className="print-sign__id">Anzeigen-ID {shortId(listing.id)}</p>
      <div className="print-sign__logo">
        <Logo size={40} />
      </div>
    </div>,
    document.body,
  );
}
