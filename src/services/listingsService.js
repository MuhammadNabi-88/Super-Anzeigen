import { supabase } from "../lib/supabaseClient";
import { LIMITS } from "../config/site";
import { getCategoryPath, getDescendantSlugs } from "../data/categories";

const CARD =
  "id,title,price,price_type,city,postal_code,created_at,is_top,status,offer_type,category_slug,user_id,shipping,listing_images(url,position)";
// Wie CARD, plus Beschreibung (für die großen Karten im Feed unter der Detailseite)
const FEED = `${CARD},description`;
const DETAIL =
  "*, listing_images(id,url,storage_path,position), profiles(id,display_name,avatar_url,user_type,created_at)";

// Entfernt Zeichen, die in PostgREST-Filtern Probleme machen
const clean = (s) =>
  String(s || "")
    .replace(/[,()%*\\"']/g, " ")
    .trim();

export function normalizeListing(row) {
  if (!row) return row;
  const images = [...(row.listing_images || [])].sort(
    (a, b) => a.position - b.position,
  );
  return { ...row, images, cover: images[0]?.url || null };
}

export async function searchListings({
  q,
  category,
  city,
  minPrice,
  maxPrice,
  offerType,
  shipping,
  sort = "neu",
  page = 1,
  pageSize = LIMITS.pageSize,
  userId,
  status = "active",
}) {
  let query = supabase
    .from("listings")
    .select(CARD, { count: "exact" })
    .in("status", status === "active" ? ["active", "reserved"] : [status]);
  if (userId) query = query.eq("user_id", userId);
  if (category) query = query.in("category_slug", getDescendantSlugs(category));
  for (const word of clean(q).split(/\s+/).filter(Boolean).slice(0, 5)) {
    query = query.or(`title.ilike.%${word}%,description.ilike.%${word}%`);
  }
  const c = clean(city);
  if (c) query = query.or(`city.ilike.%${c}%,postal_code.like.${c}%`);
  if (minPrice !== undefined && minPrice !== "")
    query = query.gte("price", Number(minPrice));
  if (maxPrice !== undefined && maxPrice !== "")
    query = query.lte("price", Number(maxPrice));
  if (offerType) query = query.eq("offer_type", offerType);
  if (shipping) query = query.eq("shipping", true);

  query = query.order("is_top", { ascending: false });
  if (sort === "preis-auf")
    query = query.order("price", { ascending: true, nullsFirst: false });
  else if (sort === "preis-ab")
    query = query.order("price", { ascending: false, nullsFirst: false });
  query = query.order("created_at", { ascending: false });

  const from = (page - 1) * pageSize;
  const { data, count, error } = await query.range(from, from + pageSize - 1);
  return { data: (data || []).map(normalizeListing), count: count || 0, error };
}

export async function getTopListings(limit = 12) {
  const { data, error } = await supabase
    .from("listings")
    .select(CARD)
    .in("status", ["active", "reserved"])
    .eq("is_top", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  return { data: (data || []).map(normalizeListing), error };
}

export async function getListing(id) {
  // Bilder direkt mitladen, das Profil separat (robust, auch wenn die Profil-Relation im Schema-Cache fehlt)
  const { data, error } = await supabase
    .from("listings")
    .select("*, listing_images(id,url,storage_path,position)")
    .eq("id", id)
    .maybeSingle();
  if (error || !data) return { data: null, error };
  const { data: profile } = await supabase
    .from("profiles")
    .select("id,display_name,avatar_url,user_type,created_at")
    .eq("id", data.user_id)
    .maybeSingle();
  return {
    data: normalizeListing({ ...data, profiles: profile }),
    error: null,
  };
}

export async function getSimilarListings(listing, limit = 8) {
  const { data, error } = await supabase
    .from("listings")
    .select(CARD)
    .in("status", ["active", "reserved"])
    .eq("category_slug", listing.category_slug)
    .neq("id", listing.id)
    .order("created_at", { ascending: false })
    .limit(limit);
  return { data: (data || []).map(normalizeListing), error };
}

// Endlos-Feed unter der Detailseite. Stufen: 0 = gleiche Kategorie, 1 = gleiche Hauptkategorie, 2 = alles andere.
// Die aktuelle Anzeige wird immer ausgeschlossen. Der Aufrufer wechselt die Stufe, wenn eine Seite nicht mehr voll wird.
export async function getRelatedListings(
  listing,
  { tier = 0, page = 1, pageSize = 12 } = {},
) {
  const top = getCategoryPath(listing.category_slug)[0]?.slug;
  const family = top ? getDescendantSlugs(top) : [];
  let query = supabase
    .from("listings")
    .select(FEED)
    .in("status", ["active", "reserved"])
    .neq("id", listing.id);
  if (tier === 0) query = query.eq("category_slug", listing.category_slug);
  else if (tier === 1)
    query = query
      .in("category_slug", family)
      .neq("category_slug", listing.category_slug);
  else if (family.length)
    query = query.not("category_slug", "in", `(${family.join(",")})`);
  query = query
    .order("is_top", { ascending: false })
    .order("created_at", { ascending: false });
  const from = (page - 1) * pageSize;
  const { data, error } = await query.range(from, from + pageSize - 1);
  return { data: (data || []).map(normalizeListing), error };
}

export const createListing = (payload) =>
  supabase.from("listings").insert(payload).select("id").single();
export const updateListing = (id, patch) =>
  supabase.from("listings").update(patch).eq("id", id);
export const setListingStatus = (id, status) => updateListing(id, { status });
// Zählt einen Aufruf und gibt die genaue aktuelle Anzahl zurück
export async function incrementView(id) {
  const { data, error } = await supabase.rpc("increment_view", {
    p_listing: id,
  });
  return { count: typeof data === "number" ? data : null, error };
}

// Statistik für den Besitzer: { views, favorites, conversations }
export async function getListingStats(id) {
  const { data, error } = await supabase.rpc("listing_stats", {
    p_listing: id,
  });
  return { data: Array.isArray(data) ? data[0] : data, error };
}

export const extendListing = (id) =>
  supabase.rpc("extend_listing", { p_listing: id });

// Live-Updates der Aufrufzahl (Supabase Realtime). Gibt eine Funktion zum Abmelden zurück.
export function subscribeToViews(id, onCount) {
  const channel = supabase
    .channel(`listing-views:${id}`)
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "listings",
        filter: `id=eq.${id}`,
      },
      (payload) => {
        if (typeof payload.new?.view_count === "number")
          onCount(payload.new.view_count);
      },
    )
    .subscribe();
  return () => supabase.removeChannel(channel);
}

export async function deleteListing(id) {
  const { data: images } = await supabase
    .from("listing_images")
    .select("storage_path")
    .eq("listing_id", id);
  const paths = (images || []).map((i) => i.storage_path);
  if (paths.length) await supabase.storage.from("listing-images").remove(paths);
  return supabase.from("listings").delete().eq("id", id);
}

export async function countActiveListings(userId) {
  const { count } = await supabase
    .from("listings")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .in("status", ["active", "reserved"]);
  return count || 0;
}

// Alle eigenen Anzeigen (jeder Status) – dank RLS sieht man hier nur die eigenen
export async function listMyListings(userId) {
  const { data, error } = await supabase
    .from("listings")
    .select(CARD)
    .eq("user_id", userId)
    .neq("status", "deleted")
    .order("created_at", { ascending: false });
  return { data: (data || []).map(normalizeListing), error };
}
