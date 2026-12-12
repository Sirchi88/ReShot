// Zeichnet Vorher/Nachher-Kombinationen – für Vorschau, Bild- und Video-Export gleich.

export const BG = '#111111';

export const IDENTITY = () => ({ tx: 0, ty: 0, scale: 1, rot: 0 });

/** Bild füllend (cover) in Rechteck zeichnen. */
export function drawCover(ctx, img, x, y, w, h) {
  const s = Math.max(w / img.width, h / img.height);
  const dw = img.width * s, dh = img.height * s;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
  ctx.restore();
}

/** Nachher-Foto mit Feinjustierung (Verschieben/Zoom/Drehung) zeichnen. */
export function drawAligned(ctx, img, x, y, w, h, t) {
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = '#000';
  ctx.fillRect(x, y, w, h);
  ctx.translate(x + w / 2 + t.tx * w, y + h / 2 + t.ty * h);
  ctx.rotate(t.rot);
  ctx.scale(t.scale, t.scale);
  const s = Math.max(w / img.width, h / img.height);
  const dw = img.width * s, dh = img.height * s;
  ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
  ctx.restore();
}

export function gapFor(W, H) {
  return Math.max(2, Math.round(Math.min(W, H) * 0.012));
}

/** Größe des Ergebnisses für einen Effekt, ausgehend von der Einzelbildgröße W×H. */
export function compositeSize(effect, W, H) {
  const g = gapFor(W, H);
  if (effect === 'side') return { w: W * 2 + g, h: H };
  if (effect === 'stack') return { w: W, h: H * 2 + g };
  return { w: W, h: H };
}

/**
 * Zeichnet den Effekt in ein Canvas der Größe compositeSize(effect, W, H) * scale.
 * p: { wipe, fade, blinkNew, adjustOpacity, handle }
 */
export function drawComposite(ctx, effect, oldImg, newImg, t, p, W, H) {
  const g = gapFor(W, H);
  ctx.imageSmoothingQuality = 'high';
  switch (effect) {
    case 'side':
      ctx.fillStyle = BG; ctx.fillRect(0, 0, W * 2 + g, H);
      drawCover(ctx, oldImg, 0, 0, W, H);
      drawAligned(ctx, newImg, W + g, 0, W, H, t);
      break;
    case 'stack':
      ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H * 2 + g);
      drawCover(ctx, oldImg, 0, 0, W, H);
      drawAligned(ctx, newImg, 0, H + g, W, H, t);
      break;
    case 'fade':
      drawCover(ctx, oldImg, 0, 0, W, H);
      ctx.globalAlpha = p.fade;
      drawAligned(ctx, newImg, 0, 0, W, H, t);
      ctx.globalAlpha = 1;
      break;
    case 'blink':
      if (p.blinkNew) drawAligned(ctx, newImg, 0, 0, W, H, t);
      else drawCover(ctx, oldImg, 0, 0, W, H);
      break;
    case 'adjust':
      drawCover(ctx, oldImg, 0, 0, W, H);
      ctx.globalAlpha = p.adjustOpacity;
      drawAligned(ctx, newImg, 0, 0, W, H, t);
      ctx.globalAlpha = 1;
      break;
    case 'old':
      drawCover(ctx, oldImg, 0, 0, W, H);
      break;
    case 'new':
      drawAligned(ctx, newImg, 0, 0, W, H, t);
      break;
    case 'wipe':
    default: {
      const xLine = Math.round(W * p.wipe);
      drawAligned(ctx, newImg, 0, 0, W, H, t);
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, xLine, H); ctx.clip();
      drawCover(ctx, oldImg, 0, 0, W, H);
      ctx.restore();
      if (p.wipe > 0.001 && p.wipe < 0.999) drawWipeLine(ctx, xLine, W, H, p.handle !== false);
    }
  }
}

function drawWipeLine(ctx, x, W, H, handle) {
  const lw = Math.max(2, Math.round(Math.min(W, H) * 0.005));
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.45)';
  ctx.shadowBlur = lw * 3;
  ctx.fillStyle = '#fff';
  ctx.fillRect(x - lw / 2, 0, lw, H);
  if (handle) {
    const r = Math.max(10, Math.min(W, H) * 0.045);
    ctx.fillStyle = '#C0D69B';
    ctx.beginPath(); ctx.arc(x, H / 2, r, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#111111';
    const a = r * 0.38;
    ctx.beginPath();
    ctx.moveTo(x - r * 0.18, H / 2 - a); ctx.lineTo(x - r * 0.62, H / 2); ctx.lineTo(x - r * 0.18, H / 2 + a);
    ctx.moveTo(x + r * 0.18, H / 2 - a); ctx.lineTo(x + r * 0.62, H / 2); ctx.lineTo(x + r * 0.18, H / 2 + a);
    ctx.fill();
  }
  ctx.restore();
}
