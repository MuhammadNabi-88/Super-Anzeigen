import { useState } from "react";
import { signUp, verifyPhoneCode } from "../../services/authService";
import { istEmail, normalizePhone, fehlerText } from "../../utils/auth";
import PasswordField from "./PasswordField";
import ContactToggle from "./ContactToggle";

export default function RegisterForm({ onSwitchToLogin }) {
  const [vorname, setVorname] = useState("");
  const [nachname, setNachname] = useState("");
  const [art, setArt] = useState("email");
  const [kontakt, setKontakt] = useState("");
  const [passwort, setPasswort] = useState("");
  const [agb, setAgb] = useState(false);
  const [schritt, setSchritt] = useState("form"); // form | email | code
  const [code, setCode] = useState("");
  const [fehler, setFehler] = useState("");
  const [busy, setBusy] = useState(false);

  const absenden = async (e) => {
    e.preventDefault();
    setFehler("");
    const phone = art === "phone" ? normalizePhone(kontakt) : null;
    if (art === "email" && !istEmail(kontakt))
      return setFehler("Bitte gib eine gültige E-Mail-Adresse ein.");
    if (art === "phone" && !phone)
      return setFehler(
        "Bitte gib eine gültige Telefonnummer ein, z.B. 0171 1234567.",
      );
    if (passwort.length < 8)
      return setFehler("Das Passwort braucht mindestens 8 Zeichen.");

    setBusy(true);
    const { data, error } = await signUp({
      ...(art === "email" ? { email: kontakt.trim() } : { phone }),
      password: passwort,
      firstName: vorname.trim(),
      lastName: nachname.trim(),
    });
    setBusy(false);

    if (error) return setFehler(fehlerText(error));
    // Bestehende E-Mail: Supabase gibt dann einen Nutzer ohne Identitäten zurück
    if (data.user && data.user.identities?.length === 0)
      return setFehler(
        "Für diese Angabe gibt es schon ein Konto. Bitte melde dich an.",
      );
    if (data.session) return; // sofort angemeldet, App leitet weiter
    setSchritt(art === "email" ? "email" : "code");
  };

  const codePruefen = async (e) => {
    e.preventDefault();
    setFehler("");
    setBusy(true);
    const { error } = await verifyPhoneCode(
      normalizePhone(kontakt),
      code.trim(),
    );
    setBusy(false);
    if (error) setFehler(fehlerText(error));
  };

  if (schritt === "email")
    return (
      <div className="auth-done" role="status">
        <h2 className="auth-h2">Fast geschafft</h2>
        <p>
          Wir haben dir einen Bestätigungslink an <strong>{kontakt}</strong>{" "}
          geschickt. Öffne die E-Mail und klicke auf den Link. Danach kannst du
          dich anmelden.
        </p>
        <button type="button" className="auth-btn" onClick={onSwitchToLogin}>
          Zur Anmeldung
        </button>
      </div>
    );

  if (schritt === "code")
    return (
      <form className="auth-form" onSubmit={codePruefen}>
        <h2 className="auth-h2">Code eingeben</h2>
        <p>
          Wir haben dir einen Code per SMS an <strong>{kontakt}</strong>{" "}
          geschickt.
        </p>
        <div className="auth-field">
          <label htmlFor="reg-code">Bestätigungscode</label>
          <input
            id="reg-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
        </div>
        {fehler && (
          <p className="auth-error" role="alert">
            {fehler}
          </p>
        )}
        <button className="auth-btn" disabled={busy}>
          {busy ? "Wird geprüft…" : "Bestätigen"}
        </button>
      </form>
    );

  return (
    <form className="auth-form" onSubmit={absenden} noValidate>
      <div className="auth-row">
        <div className="auth-field">
          <label htmlFor="reg-vorname">Vorname</label>
          <input
            id="reg-vorname"
            value={vorname}
            onChange={(e) => setVorname(e.target.value)}
            autoComplete="given-name"
            required
          />
        </div>
        <div className="auth-field">
          <label htmlFor="reg-nachname">Nachname</label>
          <input
            id="reg-nachname"
            value={nachname}
            onChange={(e) => setNachname(e.target.value)}
            autoComplete="family-name"
            required
          />
        </div>
      </div>

      <ContactToggle
        value={art}
        onChange={(v) => {
          setArt(v);
          setKontakt("");
        }}
      />
      <div className="auth-field">
        <label htmlFor="reg-kontakt">
          {art === "email" ? "E-Mail-Adresse" : "Telefonnummer"}
        </label>
        <input
          id="reg-kontakt"
          type={art === "email" ? "email" : "tel"}
          value={kontakt}
          onChange={(e) => setKontakt(e.target.value)}
          autoComplete={art === "email" ? "email" : "tel"}
          placeholder={art === "email" ? "name@beispiel.de" : "0171 1234567"}
          required
        />
      </div>

      <PasswordField
        id="reg-pw"
        label="Passwort"
        value={passwort}
        onChange={setPasswort}
        autoComplete="new-password"
        hint="Mindestens 8 Zeichen."
      />

      <label className="auth-check">
        <input
          type="checkbox"
          checked={agb}
          onChange={(e) => setAgb(e.target.checked)}
          required
        />
        <span>Ich akzeptiere die AGB und die Datenschutzerklärung.</span>
      </label>

      {fehler && (
        <p className="auth-error" role="alert">
          {fehler}
        </p>
      )}
      <button
        className="auth-btn"
        disabled={busy || !vorname || !nachname || !agb}
      >
        {busy ? "Konto wird erstellt…" : "Kostenloses Konto erstellen"}
      </button>
    </form>
  );
}
