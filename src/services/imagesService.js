import { supabase } from "../lib/supabaseClient";
import { STORAGE_BUCKET } from "../config/site";
import { compressImage } from "../utils/image";

// Lädt EIN Bild (verkleinert) hoch und gibt { url, path } zurück
export async function uploadListingImage({ userId, listingId, file }) {
  const blob = await compressImage(file);
  const path = `${userId}/${listingId}/${crypto.randomUUID()}.jpg`;
  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(path, blob, {
      contentType: "image/jpeg",
      cacheControl: "31536000",
    });
  if (error) throw error;
  const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
  return { url: data.publicUrl, path };
}

export const saveImageRows = (listingId, items) =>
  supabase
    .from("listing_images")
    .insert(
      items.map((i) => ({
        listing_id: listingId,
        url: i.url,
        storage_path: i.path,
        position: i.position,
      })),
    );

export const updateImagePosition = (id, position) =>
  supabase.from("listing_images").update({ position }).eq("id", id);

export async function removeImages(items) {
  if (!items.length) return;
  await supabase.storage
    .from(STORAGE_BUCKET)
    .remove(items.map((i) => i.storage_path));
  await supabase
    .from("listing_images")
    .delete()
    .in(
      "id",
      items.map((i) => i.id),
    );
}
