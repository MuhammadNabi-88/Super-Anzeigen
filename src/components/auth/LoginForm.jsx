import { useState } from "react";
import { signIn } from "../../services/authService";
import { istEmail, normalizePhone, fehlerText } from "../../utils/auth";
import PasswordField from "./PasswordField";

export default function LoginForm() {
  const [kontakt, setKontakt] = useState("");
  const [passwort, setPasswort] = useState("");
  const [fehler, setFehler] = useState("");
  const [busy, setBusy] = useState(false);

  const absenden = async (e) => {
    e.preventDefault();
    setFehler("");
    const mail = istEmail(kontakt);
    const phone = mail ? null : normalizePhone(kontakt);
    if (!mail && !phone)
      return setFehler(
        "Bitte gib deine E-Mail-Adresse oder Telefonnummer ein.",
      );

    setBusy(true);
    const { error } = await signIn({
      ...(mail ? { email: kontakt.trim() } : { phone }),
      password: passwort,
    });
    setBusy(false);
    if (error) setFehler(fehlerText(error));
  };

  return (
    <form className="auth-form" onSubmit={absenden} noValidate>
      <div className="auth-field">
        <label htmlFor="login-kontakt">E-Mail oder Telefonnummer</label>
        <input
          id="login-kontakt"
          value={kontakt}
          onChange={(e) => setKontakt(e.target.value)}
          autoComplete="username"
          required
        />
      </div>
      <PasswordField
        id="login-pw"
        label="Passwort"
        value={passwort}
        onChange={setPasswort}
        autoComplete="current-password"
      />
      {fehler && (
        <p className="auth-error" role="alert">
          {fehler}
        </p>
      )}
      <button className="auth-btn" disabled={busy}>
        {busy ? "Wird angemeldet…" : "Anmelden"}
      </button>
    </form>
  );
}
