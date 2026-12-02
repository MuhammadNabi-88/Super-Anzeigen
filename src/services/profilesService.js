import { supabase } from "../lib/supabaseClient";

export const getProfile = (id) =>
  supabase
    .from("profiles")
    .select("id,display_name,avatar_url,user_type,is_admin,created_at")
    .eq("id", id)
    .maybeSingle();
export const getPrivateProfile = (id) =>
  supabase
    .from("profile_private")
    .select("first_name,last_name,phone")
    .eq("id", id)
    .maybeSingle();
export const updateProfile = (id, patch) =>
  supabase.from("profiles").update(patch).eq("id", id);
export const updatePrivateProfile = (id, patch) =>
  supabase.from("profile_private").upsert({ id, ...patch });
