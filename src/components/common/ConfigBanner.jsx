import { isSupabaseConfigured } from "../../lib/supabaseClient";

export default function ConfigBanner() {
  if (isSupabaseConfigured) return null;
  return (
    <div className="config-banner" role="alert">
      <strong>Supabase ist noch nicht verbunden.</strong> Trage in der Datei{" "}
      <code>.env</code> deine <code>VITE_SUPABASE_URL</code> und{" "}
      <code>VITE_SUPABASE_ANON_KEY</code> ein (siehe docs/DEPLOYMENT.md) und
      starte <code>npm run dev</code> neu.
    </div>
  );
}
