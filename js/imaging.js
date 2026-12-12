// Bild laden, skalieren, Kanten erkennen.

export const MAX_SIDE = 3000; // Arbeitsauflösung (iOS-Canvas-Limits beachten)

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

/** Datei -> Canvas (EXIF-Ausrichtung wird vom Browser angewandt), max. MAX_SIDE. */
export async function loadImageFile(file, maxSide = MAX_SIDE) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    await img.decode();
    const s = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const c = makeCanvas(img.naturalWidth * s, img.naturalHeight * s);
    const ctx = c.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return c;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Ausschnitt einer Quelle im Seitenverhältnis `aspect` (w/h), mittig, wie object-fit: cover. */
export function coverCrop(srcW, srcH, aspect) {
  if (srcW / srcH > aspect) {
    const sw = srcH * aspect;
    return { sx: (srcW - sw) / 2, sy: 0, sw, sh: srcH };
  }
  const sh = srcW / aspect;
  return { sx: 0, sy: (srcH - sh) / 2, sw: srcW, sh };
}

/** Aktuelles Videobild im Seitenverhältnis des Vorher-Fotos aufnehmen. */
export function captureVideoFrame(video, aspect, maxSide = MAX_SIDE) {
  const { sx, sy, sw, sh } = coverCrop(video.videoWidth, video.videoHeight, aspect);
  const s = Math.min(1, maxSide / Math.max(sw, sh));
  const c = makeCanvas(sw * s, sh * s);
  const ctx = c.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(video, sx, sy, sw, sh, 0, 0, c.width, c.height);
  return c;
}

/** Kantenbild (Sobel) als transparentes Canvas in Himbeerpink. */
export function computeEdges(src, color = [224, 36, 94]) {
  const maxSide = 900;
  const s = Math.min(1, maxSide / Math.max(src.width, src.height));
  const w = Math.round(src.width * s), h = Math.round(src.height * s);
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(src, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  // Graustufen
  const g = new Float32Array(w * h);
  for (let i = 0, p = 0; i < g.length; i++, p += 4) {
    g[i] = data[p] * 0.299 + data[p + 1] * 0.587 + data[p + 2] * 0.114;
  }
  // 3x3-Weichzeichner gegen Rauschen
  const b = new Float32Array(w * h);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      b[i] = (g[i - w - 1] + g[i - w] + g[i - w + 1] + g[i - 1] + g[i] + g[i + 1] +
              g[i + w - 1] + g[i + w] + g[i + w + 1]) / 9;
    }
  }
  // Sobel
  const m = new Float32Array(w * h);
  let sum = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const gx = -b[i - w - 1] - 2 * b[i - 1] - b[i + w - 1] + b[i - w + 1] + 2 * b[i + 1] + b[i + w + 1];
      const gy = -b[i - w - 1] - 2 * b[i - w] - b[i - w + 1] + b[i + w - 1] + 2 * b[i + w] + b[i + w + 1];
      const v = Math.sqrt(gx * gx + gy * gy);
      m[i] = v;
      sum += v;
    }
  }
  const mean = sum / (w * h);
  const lo = mean * 1.6, hi = mean * 4;
  const out = ctx.createImageData(w, h);
  const o = out.data;
  for (let i = 0, p = 0; i < m.length; i++, p += 4) {
    const a = Math.min(1, Math.max(0, (m[i] - lo) / (hi - lo)));
    o[p] = color[0]; o[p + 1] = color[1]; o[p + 2] = color[2];
    o[p + 3] = Math.round(a * 255);
  }
  ctx.putImageData(out, 0, 0);
  return c;
}

export function canvasToBlob(canvas, type = 'image/jpeg', quality = 0.92) {
  return new Promise((res, rej) =>
    canvas.toBlob(b => (b ? res(b) : rej(new Error('Bild konnte nicht erzeugt werden'))), type, quality));
}
