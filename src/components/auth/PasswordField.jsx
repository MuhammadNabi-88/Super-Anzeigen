import { useState } from "react";

export default function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
  hint,
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="auth-pw">
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          required
          minLength={8}
        />
        <button
          type="button"
          className="auth-pw__toggle"
          onClick={() => setShow(!show)}
          aria-pressed={show}
        >
          {show ? "Verbergen" : "Anzeigen"}
        </button>
      </div>
      {hint && <p className="auth-hint">{hint}</p>}
    </div>
  );
}
