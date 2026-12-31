import { LONG_SIDE, MAX_BYTES } from './photoRules.js';

const SMALLEST = 300; // pixels on the long side; below this a photo looks blurry on a card

const encode = (canvas, quality) => new Promise((done) => { canvas.toBlob(done, 'image/jpeg', quality); });
const asDataUrl = (blob) => new Promise((done, fail) => {
  const r = new FileReader();
  r.onload = () => done(r.result);
  r.onerror = () => fail(r.error);
  r.readAsDataURL(blob);
});

/**
 * Turns a chosen picture into a small JPEG the site can use. Drawing it afresh also drops hidden details
 * such as where it was taken. Throws with a message to show the owner.
 */
export async function shrink(file) {
  let pic;
  try { pic = await createImageBitmap(file); } catch { throw new Error(`We couldn’t open ${file.name}. Please use a JPG or PNG photo.`); }
  try {
    const long = Math.max(pic.width, pic.height);
    if (long < SMALLEST) throw new Error(`${file.name} is too small. Please choose a larger photo.`);
    const scale = Math.min(1, LONG_SIDE / long);
    const canvas = Object.assign(document.createElement('canvas'), { width: Math.max(1, Math.round(pic.width * scale)), height: Math.max(1, Math.round(pic.height * scale)) });
    const c = canvas.getContext('2d');
    c.imageSmoothingQuality = 'high';
    c.fillStyle = '#fff'; // behind see-through pictures
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.drawImage(pic, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.84, 0.7, 0.5, 0.3]) {
      const blob = await encode(canvas, quality);
      if (blob && blob.size <= MAX_BYTES) return await asDataUrl(blob);
    }
    throw new Error(`We couldn’t use ${file.name}. Please try another photo.`);
  } finally { pic.close(); }
}
