export const userName = (user, profile) =>
  profile?.display_name ||
  user?.user_metadata?.full_name ||
  user?.email?.split("@")[0] ||
  user?.phone ||
  "Nutzer";
