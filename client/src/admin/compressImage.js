// Web servers often reject uploads over 1 MB (error 413), so larger images are shrunk in the browser first.
const TARGET_BYTES = 950 * 1024;
const MAX_SIDE = 2000;

const toBlob = (canvas, type, quality) => new Promise((resolve) => canvas.toBlob(resolve, type, quality));

export default async function compressImage(file) {
  if (file.size <= TARGET_BYTES) return file;

  const bitmap = await createImageBitmap(file);
  let scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  let quality = 0.9;
  let blob;

  // Lower the quality first, then the dimensions, until the file fits. WebP keeps logo transparency.
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    blob = await toBlob(canvas, 'image/webp', quality);
    if (blob && blob.size <= TARGET_BYTES) break;
    if (quality > 0.75) quality -= 0.07;
    else scale *= 0.85;
  }
  bitmap.close();

  if (!blob || blob.size >= file.size) return file;
  // Browsers without WebP export return PNG here; the extension follows the real type.
  const extension = blob.type === 'image/webp' ? 'webp' : 'png';
  return new File([blob], `${file.name.replace(/\.[^.]+$/, '')}.${extension}`, { type: blob.type });
}
