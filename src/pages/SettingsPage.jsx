import { useAuth } from "../context/AuthContext";
import { usePageTitle } from "../hooks/usePageTitle";
import ProfileForm from "../components/account/ProfileForm";
import PasswordForm from "../components/account/PasswordForm";
import Button from "../components/common/Button";

export default function SettingsPage() {
  const { user, signOut } = useAuth();
  usePageTitle("Einstellungen");
  return (
    <div className="container container--narrow page stack">
      <h1>Einstellungen</h1>
      <section className="card">
        <h2>Konto</h2>
        <dl
          className="specs"
          style={{ gridTemplateColumns: "1fr", marginTop: 12 }}
        >
          {user.email && (
            <div className="specs__row">
              <dt>E-Mail</dt>
              <dd>{user.email}</dd>
            </div>
          )}
          {user.phone && (
            <div className="specs__row">
              <dt>Telefon</dt>
              <dd>{user.phone}</dd>
            </div>
          )}
        </dl>
      </section>
      <ProfileForm />
      <PasswordForm />
      <div>
        <Button variant="secondary" icon="logout" onClick={signOut}>
          Abmelden
        </Button>
      </div>
    </div>
  );
}
