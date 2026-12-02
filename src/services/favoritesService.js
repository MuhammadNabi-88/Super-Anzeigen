import { supabase } from "../lib/supabaseClient";
import { normalizeListing } from "./listingsService";

export async function listFavoriteIds(userId) {
  const { data } = await supabase
    .from("favorites")
    .select("listing_id")
    .eq("user_id", userId);
  return (data || []).map((r) => r.listing_id);
}
export const addFavorite = (userId, listingId) =>
  supabase.from("favorites").insert({ user_id: userId, listing_id: listingId });
export const removeFavorite = (userId, listingId) =>
  supabase
    .from("favorites")
    .delete()
    .eq("user_id", userId)
    .eq("listing_id", listingId);

export async function listFavoriteListings(userId) {
  const { data, error } = await supabase
    .from("favorites")
    .select(
      "created_at, listings(id,title,price,price_type,city,postal_code,created_at,is_top,status,offer_type,category_slug,user_id,shipping,listing_images(url,position))",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  return {
    data: (data || []).map((r) => normalizeListing(r.listings)).filter(Boolean),
    error,
  };
}
