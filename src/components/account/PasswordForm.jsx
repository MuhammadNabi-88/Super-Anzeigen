import { useState } from "react";
import { useToast } from "../../context/ToastContext";
import { updatePassword } from "../../services/authService";
import { fehlerText } from "../../utils/auth";
import PasswordField from "../auth/PasswordField";
import Button from "../common/Button";

export default function PasswordForm() {
  const toast = useToast();
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const save = async (e) => {
    e.preventDefault();
    setErr("");
    setBusy(true);
    const { error } = await updatePassword(pw);
    setBusy(false);
    if (error) return setErr(fehlerText(error));
    setPw("");
    toast.success("Passwort geändert.");
  };

  return (
    <form className="card stack" onSubmit={save}>
      <h2>Passwort ändern</h2>
      <PasswordField
        id="new-pw"
        label="Neues Passwort"
        value={pw}
        onChange={setPw}
        autoComplete="new-password"
        hint="Mindestens 8 Zeichen."
      />
      {err && (
        <p className="alert alert--error" role="alert">
          {err}
        </p>
      )}
      <div>
        <Button type="submit" loading={busy}>
          Passwort speichern
        </Button>
      </div>
    </form>
  );
}
