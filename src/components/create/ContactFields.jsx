import { useState } from "react";
import Field from "../common/Field";

export default function ContactFields({
  kind,
  shipping,
  phone,
  offerType,
  onChange,
  error,
}) {
  const [showPhone, setShowPhone] = useState(Boolean(phone));
  return (
    <div className="stack">
      <div className="chips" role="radiogroup" aria-label="Anzeigenart">
        {[
          ["angebot", "Ich biete an"],
          ["gesuch", "Ich suche"],
        ].map(([v, l]) => (
          <button
            type="button"
            key={v}
            role="radio"
            aria-checked={offerType === v}
            className={`chip ${offerType === v ? "is-active" : ""}`}
            onClick={() => onChange({ offer_type: v })}
          >
            {l}
          </button>
        ))}
      </div>
      {["general", "free"].includes(kind) && (
        <label className="check">
          <input
            type="checkbox"
            checked={shipping}
            onChange={(e) => onChange({ shipping: e.target.checked })}
          />{" "}
          Versand möglich
        </label>
      )}
      <label className="check">
        <input
          type="checkbox"
          checked={showPhone}
          onChange={(e) => {
            setShowPhone(e.target.checked);
            if (!e.target.checked) onChange({ contact_phone: "" });
          }}
        />
        Telefonnummer in der Anzeige zeigen
      </label>
      {showPhone && (
        <Field label="Telefonnummer" error={error}>
          {(id) => (
            <input
              id={id}
              className="input"
              type="tel"
              style={{ maxWidth: 320 }}
              placeholder="0171 1234567"
              value={phone}
              onChange={(e) => onChange({ contact_phone: e.target.value })}
              autoComplete="tel"
            />
          )}
        </Field>
      )}
      <p className="muted small">
        Ohne Telefonnummer melden sich Interessenten über den Chat bei dir.
        Deine E-Mail wird nie angezeigt.
      </p>
    </div>
  );
}
