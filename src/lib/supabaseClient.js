import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// false, solange die .env noch nicht ausgefüllt ist: die Seite zeigt dann einen Hinweis statt weißem Bildschirm.
export const isSupabaseConfigured = Boolean(
  url && key && !url.includes("DEIN-PROJEKT") && !key.includes("DEIN-ANON"),
);

export const supabase = createClient(
  url || "https://placeholder.supabase.co",
  key || "placeholder-key",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);
