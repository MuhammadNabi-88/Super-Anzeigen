import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import {
  getPrivateProfile,
  updatePrivateProfile,
  updateProfile,
} from "../../services/profilesService";
import Field from "../common/Field";
import Button from "../common/Button";

export default function ProfileForm() {
  const { user, profile, refreshProfile } = useAuth();
  const toast = useToast();
  const [f, setF] = useState({
    display_name: "",
    first_name: "",
    last_name: "",
    phone: "",
    user_type: "privat",
  });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    getPrivateProfile(user.id).then(({ data }) =>
      setF((x) => ({
        ...x,
        first_name: data?.first_name || "",
        last_name: data?.last_name || "",
        phone: data?.phone || "",
      })),
    );
  }, [user.id]);
  useEffect(() => {
    if (profile)
      setF((x) => ({
        ...x,
        display_name: profile.display_name,
        user_type: profile.user_type,
      }));
  }, [profile]);

  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    const a = await updateProfile(user.id, {
      display_name: f.display_name.trim() || "Nutzer",
      user_type: f.user_type,
    });
    const b = await updatePrivateProfile(user.id, {
      first_name: f.first_name.trim(),
      last_name: f.last_name.trim(),
      phone: f.phone.trim(),
    });
    setBusy(false);
    if (a.error || b.error) return toast.error("Speichern nicht möglich.");
    toast.success("Profil gespeichert.");
    refreshProfile();
  };

  return (
    <form className="card stack" onSubmit={save}>
      <h2>Profil</h2>
      <Field
        label="Anzeigename"
        hint="So sehen dich andere Nutzer, z. B. „Anna K.“"
      >
        {(id) => (
          <input
            id={id}
            className="input"
            maxLength={40}
            value={f.display_name}
            onChange={(e) => setF({ ...f, display_name: e.target.value })}
          />
        )}
      </Field>
      <div className="form-grid">
        <Field label="Vorname">
          {(id) => (
            <input
              id={id}
              className="input"
              value={f.first_name}
              onChange={(e) => setF({ ...f, first_name: e.target.value })}
              autoComplete="given-name"
            />
          )}
        </Field>
        <Field label="Nachname">
          {(id) => (
            <input
              id={id}
              className="input"
              value={f.last_name}
              onChange={(e) => setF({ ...f, last_name: e.target.value })}
              autoComplete="family-name"
            />
          )}
        </Field>
        <Field label="Telefon (privat, nur für dich sichtbar)">
          {(id) => (
            <input
              id={id}
              className="input"
              type="tel"
              value={f.phone}
              onChange={(e) => setF({ ...f, phone: e.target.value })}
              autoComplete="tel"
            />
          )}
        </Field>
        <Field label="Nutzerart">
          {(id) => (
            <select
              id={id}
              className="select"
              value={f.user_type}
              onChange={(e) => setF({ ...f, user_type: e.target.value })}
            >
              <option value="privat">Privat</option>
              <option value="gewerblich">Gewerblich</option>
            </select>
          )}
        </Field>
      </div>
      <div>
        <Button type="submit" loading={busy}>
          Speichern
        </Button>
      </div>
    </form>
  );
}
