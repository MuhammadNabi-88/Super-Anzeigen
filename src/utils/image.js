import { LIMITS } from "../config/site";

const OK_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function validateImage(file) {
  if (!OK_TYPES.includes(file.type)) return "Bitte nutze JPG, PNG oder WebP.";
  if (file.size > LIMITS.maxImageMB * 1024 * 1024)
    return `Das Bild ist größer als ${LIMITS.maxImageMB} MB.`;
  return null;
}

// Verkleinert auf maximal LIMITS.imageMaxSide und speichert als JPEG: spart Speicher und lädt schnell.
export async function compressImage(file) {
  const bitmap = await createImageBitmap(file, {
    imageOrientation: "from-image",
  });
  const scale = Math.min(
    1,
    LIMITS.imageMaxSide / Math.max(bitmap.width, bitmap.height),
  );
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff"; // PNG mit Transparenz
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  const blob = await new Promise((res) =>
    canvas.toBlob(res, "image/jpeg", LIMITS.imageQuality),
  );
  if (!blob) throw new Error("Bild konnte nicht verarbeitet werden.");
  return blob;
}
