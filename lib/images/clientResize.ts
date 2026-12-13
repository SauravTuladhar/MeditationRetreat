// Browser-only: downscales/re-compresses an oversized photo before it's
// uploaded, so a straight-from-phone-camera file (often 3000px+, several
// MB) doesn't get stored at full size. Skips SVG (vector, nothing to
// downscale) and GIF (animated frames would be flattened by a canvas
// redraw) -- those pass through unchanged.
const SKIP_TYPES = new Set(["image/svg+xml", "image/gif"]);

export async function resizeImageFile(file: File, { maxDimension = 2000, quality = 0.85 }: { maxDimension?: number; quality?: number } = {}): Promise<File> {
  if (SKIP_TYPES.has(file.type)) return file;

  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
  if (scale === 1) return file; // already within bounds, nothing to do

  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return file;
  ctx.drawImage(bitmap, 0, 0, width, height);

  const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, file.type, quality));
  if (!blob) return file;
  return new File([blob], file.name, { type: file.type });
}
