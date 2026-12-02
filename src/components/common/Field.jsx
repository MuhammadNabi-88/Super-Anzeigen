import { useId } from "react";

// Label + Eingabefeld + Hinweis/Fehler. children ist eine Funktion: (id) => <input id={id} />
export default function Field({ label, hint, error, required, children }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required && (
          <span className="field__req" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      {children(id)}
      {hint && !error && <p className="field__hint">{hint}</p>}
      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
