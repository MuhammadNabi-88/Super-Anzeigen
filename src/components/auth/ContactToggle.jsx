export default function ContactToggle({ value, onChange }) {
  return (
    <div className="auth-toggle" role="group" aria-label="Wie möchtest du dich anmelden?">
      {[
        { id: "email", label: "E-Mail" },
        { id: "phone", label: "Telefon" },
      ].map((o) => (
        <button
          key={o.id}
          type="button"
          className="auth-toggle__btn"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
