export default function FormSection({ number, title, hint, children }) {
  return (
    <section className="fsection card">
      <header className="fsection__head">
        <span className="fsection__num" aria-hidden="true">
          {number}
        </span>
        <div>
          <h2>{title}</h2>
          {hint && <p className="muted small">{hint}</p>}
        </div>
      </header>
      <div className="fsection__body">{children}</div>
    </section>
  );
}
