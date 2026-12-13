// Optimise camera photos and screenshots before sending them to the repository.
export async function prepareCover(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Choose a JPEG, PNG or WebP image.');
  }
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('This image could not be opened. Choose another JPEG, PNG or WebP file.');
  }
  const canvas = document.createElement('canvas');
  try {
    const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  } finally {
    bitmap.close();
  }
  const image = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.88));
  if (!image) throw new Error('The browser could not prepare this cover. Please choose another image.');

  const bytes = await image.arrayBuffer();
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  const hash = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
  const extension = image.type === 'image/webp' ? 'webp' : 'png';
  const base64 = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = () => reject(new Error('Could not read the cover image.'));
    reader.readAsDataURL(image);
  });
  return { path: 'images/projects/uploads/' + hash + '.' + extension, base64 };
}
