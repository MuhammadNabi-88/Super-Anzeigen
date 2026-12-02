import { Component } from "react";

// Verhindert die "weiße Seite": bei einem Fehler wird eine freundliche Meldung gezeigt.
export default class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error("SuperAnzeigen Fehler:", error, info);
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="fatal">
        <h1>Oje, da ist etwas schiefgelaufen.</h1>
        <p>
          Bitte lade die Seite neu. Wenn das Problem bleibt, schreib uns kurz.
        </p>
        <button
          className="btn btn--primary btn--md"
          onClick={() => window.location.assign("/")}
        >
          Zur Startseite
        </button>
      </div>
    );
  }
}
