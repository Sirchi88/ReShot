// Video-Export: Effekt-Animation in ein Canvas zeichnen und mit MediaRecorder aufnehmen.

import { drawComposite } from './render.js';
import { makeCanvas } from './imaging.js';

export const SPEEDS = { fast: 3000, medium: 6000, slow: 10000 };
const MAX_VIDEO_SIDE = 1920;

const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Zustand zum Zeitpunkt u (0..1). Ablauf: Vorher halten → Übergang → Nachher halten → zurück. */
function paramsAt(effect, u) {
  if (effect === 'blink') {
    const steps = 8;
    return { blinkNew: Math.floor(u * steps) % 2 === 1 };
  }
  // 0–.15 Vorher, .15–.5 hin, .5–.65 Nachher, .65–1 zurück
  let v;
  if (u < 0.15) v = 0;
  else if (u < 0.5) v = ease((u - 0.15) / 0.35);
  else if (u < 0.65) v = 1;
  else v = 1 - ease((u - 0.65) / 0.35);
  return effect === 'fade' ? { fade: v } : { wipe: 1 - v, handle: false };
}

export function pickMimeType() {
  if (typeof MediaRecorder === 'undefined') return null;
  const types = ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  return types.find(t => MediaRecorder.isTypeSupported(t)) || '';
}

export async function recordVideo({ effect, speed, oldImg, newImg, t, W, H, onProgress }) {
  const mime = pickMimeType();
  if (mime === null) throw new Error('Video-Aufnahme wird auf diesem Gerät nicht unterstützt.');

  const s = Math.min(1, MAX_VIDEO_SIDE / Math.max(W, H));
  const vw = Math.round(W * s / 2) * 2, vh = Math.round(H * s / 2) * 2;
  const canvas = makeCanvas(vw, vh);
  const ctx = canvas.getContext('2d');

  const draw = u => drawComposite(ctx, effect, oldImg, newImg, t, paramsAt(effect, u), vw, vh);
  draw(0);

  const stream = canvas.captureStream(30);
  const rec = new MediaRecorder(stream, {
    ...(mime ? { mimeType: mime } : {}),
    videoBitsPerSecond: 10_000_000,
  });
  const chunks = [];
  rec.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
  const stopped = new Promise(res => (rec.onstop = res));

  const duration = SPEEDS[speed] || SPEEDS.medium;
  rec.start(250);
  await new Promise(resolve => {
    const t0 = performance.now();
    const tick = now => {
      const u = Math.min(1, (now - t0) / duration);
      draw(u);
      onProgress?.(u);
      if (u < 1) requestAnimationFrame(tick);
      else setTimeout(resolve, 120); // letztes Bild sicher mitnehmen
    };
    requestAnimationFrame(tick);
  });
  rec.stop();
  await stopped;
  stream.getTracks().forEach(tr => tr.stop());

  const type = rec.mimeType || mime || 'video/mp4';
  const blob = new Blob(chunks, { type: type.split(';')[0] });
  const ext = type.includes('mp4') ? 'mp4' : 'webm';
  return { blob, ext };
}
