export default function AboutCta({ user, onBrowse, onCreate, onRegister }) {
  return (
    <section className="about-cta" aria-labelledby="cta-title">
      <div className="about-wrap about-wrap--narrow about-cta__inner">
        <h2 id="cta-title" className="about-cta__title">
          Bereit für deine erste Anzeige?
        </h2>
        <div className="about-hero__actions">
          <button
            type="button"
            className="about-btn about-btn--lime"
            onClick={user ? onCreate : onRegister}
          >
            {user ? "Anzeige erstellen" : "Konto erstellen"}
          </button>
          <button
            type="button"
            className="about-btn about-btn--ghost"
            onClick={onBrowse}
          >
            Erst mal stöbern
          </button>
        </div>
      </div>
    </section>
  );
}
