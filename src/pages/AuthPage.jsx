import { useEffect, useState } from "react";
import { useRouter } from "../router";
import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";
import { signInWithGoogle } from "../services/authService";
import RegisterForm from "../components/auth/RegisterForm";
import LoginForm from "../components/auth/LoginForm";
import GoogleButton from "../components/auth/GoogleButton";
import Logo from "../components/common/Logo";
import "../components/auth/auth.css";

const TABS = [
  ["register", "Konto erstellen"],
  ["login", "Anmelden"],
];
// Nur interne Pfade zulassen (Schutz vor Weiterleitung auf fremde Seiten)
const safePath = (p) =>
  p && p.startsWith("/") && !p.startsWith("//") ? p : "/";

export default function AuthPage() {
  const { query, navigate } = useRouter();
  const { user } = useAuth();
  const weiter = safePath(query.get("weiter"));
  const [tab, setTab] = useState(
    query.get("tab") ||
      (weiter.startsWith("/inserieren") ? "register" : "login"),
  );
  usePageTitle(tab === "register" ? "Konto erstellen" : "Anmelden");

  useEffect(() => {
    if (user) navigate(weiter, { replace: true });
  }, [user, weiter, navigate]);

  const reason = weiter.startsWith("/inserieren")
    ? "Um eine Anzeige zu erstellen, brauchst du ein kostenloses Konto. Neu hier? Erstelle eins. Schon dabei? Melde dich an."
    : null;

  return (
    <main className="auth">
      <div className="auth-card">
        <div className="auth-logo">
          <Logo />
        </div>
        <h1 className="auth-title">
          {tab === "register"
            ? "Kostenloses Konto erstellen"
            : "Willkommen zurück"}
        </h1>
        <p className="auth-sub">
          {reason ||
            (tab === "register"
              ? "In einer Minute startklar."
              : "Melde dich mit deinem Konto an.")}
        </p>
        <div className="auth-tabs" role="tablist" aria-label="Konto">
          {TABS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`auth-tab-${id}`}
              aria-selected={tab === id}
              aria-controls="auth-panel"
              className="auth-tab"
              onClick={() => setTab(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          id="auth-panel"
          role="tabpanel"
          aria-labelledby={`auth-tab-${tab}`}
        >
          {tab === "register" ? (
            <RegisterForm onSwitchToLogin={() => setTab("login")} />
          ) : (
            <LoginForm />
          )}
        </div>
        <div className="auth-or" aria-hidden="true">
          <span>oder</span>
        </div>
        <GoogleButton
          onClick={() =>
            signInWithGoogle(`/anmelden?weiter=${encodeURIComponent(weiter)}`)
          }
        />
      </div>
    </main>
  );
}
