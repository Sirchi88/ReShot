import { loadImageFile, captureVideoFrame, computeEdges, canvasToBlob, makeCanvas } from './imaging.js';
import { drawComposite, compositeSize, IDENTITY } from './render.js';
import { recordVideo } from './video.js';

const $ = id => document.getElementById(id);

const S = {
  oldImg: null,      // Canvas Vorher
  oldURL: null,      // Object-URL für das Overlay
  newImg: null,      // Canvas Nachher
  edges: null,       // Kanten-Canvas
  effect: 'wipe',
  wipe: 0.5,
  fade: 0.5,
  blinkNew: false,
  adjust: false,
  adjustOpacity: 0.5,
  t: IDENTITY(),
  stream: null,
  cams: [],
  camIdx: 0,
  vEffect: 'wipe',
  vSpeed: 'medium',
};

const aspectOld = () => S.oldImg.width / S.oldImg.height;

/* ================= Hilfen ================= */

function show(screen) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === 'screen-' + screen));
  if (screen === 'align') { layoutAlign(); startCamera(); }
  else stopCamera();
  if (screen === 'compare') { layoutCompare(); }
}

let toastTimer;
function toast(msg, ms = 2400) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}

function fit(wrap, aspect, pad = 12) {
  const aw = wrap.clientWidth - pad * 2, ah = wrap.clientHeight - pad * 2;
  if (aw <= 0 || ah <= 0) return { w: 0, h: 0 };
  return aw / ah > aspect ? { w: Math.floor(ah * aspect), h: Math.floor(ah) }
                          : { w: Math.floor(aw), h: Math.floor(aw / aspect) };
}

function stamp() {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

/* ================= Start ================= */

$('btn-pick-old').onclick = () => $('file-old').click();
$('file-old').onchange = async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    S.oldImg = await loadImageFile(file);
  } catch {
    toast('Foto konnte nicht geladen werden.');
    return;
  }
  if (S.oldURL) URL.revokeObjectURL(S.oldURL);
  S.oldURL = URL.createObjectURL(await canvasToBlob(S.oldImg, 'image/jpeg', 0.9));
  $('ov-photo').src = S.oldURL;
  S.edges = null;
  S.newImg = null;
  S.t = IDENTITY();
  if ($('tg-edges').getAttribute('aria-pressed') === 'true') await ensureEdges();
  show('align');
};

/* ================= Ausrichten ================= */

function layoutAlign() {
  if (!S.oldImg) return;
  const { w, h } = fit($('align-wrap'), aspectOld());
  const f = $('align-frame');
  f.style.width = w + 'px';
  f.style.height = h + 'px';
  const landscapePhoto = aspectOld() > 1.05;
  const portraitScreen = innerHeight > innerWidth;
  $('rotate-hint').classList.toggle('hidden', !(landscapePhoto && portraitScreen));
}

function camMsg(text) {
  $('cam-msg').textContent = text || '';
  $('cam-msg').classList.toggle('hidden', !text);
}

async function startCamera() {
  if (S.stream) return;
  if (!navigator.mediaDevices?.getUserMedia) {
    camMsg('Kamera nicht verfügbar. Die App muss über HTTPS geöffnet werden. Du kannst das Nachher-Foto auch aus der Mediathek wählen.');
    return;
  }
  const cam = S.cams[S.camIdx];
  const constraints = {
    audio: false,
    video: {
      ...(cam ? { deviceId: { exact: cam.deviceId } } : { facingMode: { ideal: 'environment' } }),
      width: { ideal: 4032 },
      height: { ideal: 3024 },
    },
  };
  try {
    camMsg('');
    S.stream = await navigator.mediaDevices.getUserMedia(constraints);
    const v = $('video');
    v.srcObject = S.stream;
    await v.play().catch(() => {});
    if (!S.cams.length) await listCameras();
  } catch (err) {
    console.warn(err);
    S.stream = null;
    camMsg('Kein Kamerazugriff. Bitte in den iPhone-Einstellungen erlauben – oder Nachher-Foto aus der Mediathek wählen.');
  }
}

function stopCamera() {
  if (S.stream) S.stream.getTracks().forEach(t => t.stop());
  S.stream = null;
  $('video').srcObject = null;
}

// Rückkameras (Ultraweitwinkel / Weitwinkel / Tele) zum Durchschalten
async function listCameras() {
  const devs = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'videoinput');
  const back = devs.filter(d => !/front|vorder|facetime|user/i.test(d.label));
  const name = l =>
    /ultra/i.test(l) ? '0,5×' : /tele/i.test(l) ? 'Tele' : /dual|triple/i.test(l) ? 'Auto' : '1×';
  const order = { '0,5×': 0, '1×': 1, 'Auto': 2, 'Tele': 3 };
  S.cams = back.map(d => ({ deviceId: d.deviceId, label: d.label, short: name(d.label) }))
    .sort((a, b) => order[a.short] - order[b.short]);
  const currentId = S.stream?.getVideoTracks()[0]?.getSettings().deviceId;
  const idx = S.cams.findIndex(c => c.deviceId === currentId);
  S.camIdx = idx >= 0 ? idx : 0;
  updateLensBtn();
}

function updateLensBtn() {
  const b = $('btn-lens');
  b.classList.toggle('hidden', S.cams.length < 2);
  if (S.cams[S.camIdx]) b.textContent = S.cams[S.camIdx].short;
}

$('btn-lens').onclick = async () => {
  if (S.cams.length < 2) return;
  S.camIdx = (S.camIdx + 1) % S.cams.length;
  stopCamera();
  updateLensBtn();
  await startCamera();
};

// Transparenz
function applyOpacity(v) {
  $('ov-photo').style.opacity = v;
  $('ov-edges').style.opacity = Math.min(1, v * 1.6);
}
applyOpacity($('opacity').value / 100);
$('opacity').oninput = e => {
  $('opacity-val').textContent = e.target.value + '%';
  applyOpacity(e.target.value / 100);
};

// Gedrückt halten: Vorher-Foto voll zeigen
const peekOn = e => { e.preventDefault(); applyOpacity(1); };
const peekOff = () => applyOpacity($('opacity').value / 100);
$('btn-peek').addEventListener('pointerdown', peekOn);
['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => $('btn-peek').addEventListener(ev, peekOff));
$('btn-peek').oncontextmenu = e => e.preventDefault();

function toggle(btn, on) {
  const v = on ?? btn.getAttribute('aria-pressed') !== 'true';
  btn.setAttribute('aria-pressed', String(v));
  return v;
}

$('tg-grid').onclick = e => $('grid').classList.toggle('hidden', !toggle(e.currentTarget));

async function ensureEdges() {
  if (!S.edges && S.oldImg) {
    S.edges = computeEdges(S.oldImg);
    const c = $('ov-edges');
    c.width = S.edges.width; c.height = S.edges.height;
    c.getContext('2d').drawImage(S.edges, 0, 0);
  }
}
$('tg-edges').onclick = async e => {
  const on = toggle(e.currentTarget);
  if (on) await ensureEdges();
  $('ov-edges').classList.toggle('hidden', !on);
  $('ov-photo').classList.toggle('hidden', on);
};

/* ---------- Wasserwaage ---------- */
let levelOn = false;
let smooth = null;
$('tg-level').onclick = async e => {
  const btn = e.currentTarget;
  if (!levelOn) {
    try {
      if (typeof DeviceMotionEvent !== 'undefined' && DeviceMotionEvent.requestPermission) {
        const r = await DeviceMotionEvent.requestPermission();
        if (r !== 'granted') { toast('Bewegungssensoren nicht erlaubt.'); return; }
      }
    } catch { toast('Bewegungssensoren nicht verfügbar.'); return; }
    window.addEventListener('devicemotion', onMotion);
    levelOn = true;
  } else {
    window.removeEventListener('devicemotion', onMotion);
    levelOn = false;
    smooth = null;
  }
  toggle(btn, levelOn);
  $('level').classList.toggle('hidden', !levelOn);
};

function screenAngle() {
  const a = screen.orientation?.angle ?? window.orientation ?? 0;
  return (a * Math.PI) / 180;
}

function onMotion(e) {
  const g = e.accelerationIncludingGravity;
  if (!g || g.x == null) return;
  // In Bildschirmkoordinaten drehen (y nach oben)
  const a = screenAngle();
  let x = g.x * Math.cos(a) - g.y * Math.sin(a);
  let y = g.x * Math.sin(a) + g.y * Math.cos(a);
  let z = g.z;
  // Vorzeichenkonvention vereinheitlichen: "oben" hat positives y
  if (y < 0) { x = -x; y = -y; z = -z; }
  const k = 0.2;
  smooth = smooth ? { x: smooth.x + (x - smooth.x) * k, y: smooth.y + (y - smooth.y) * k, z: smooth.z + (z - smooth.z) * k } : { x, y, z };
  const roll = (Math.atan2(smooth.x, smooth.y) * 180) / Math.PI;
  const pitch = (Math.atan2(smooth.z, Math.hypot(smooth.x, smooth.y)) * 180) / Math.PI;
  const okR = Math.abs(roll) < 1, okP = Math.abs(pitch) < 1.5;
  document.querySelector('.level-line').style.transform = `rotate(${roll.toFixed(2)}deg)`;
  $('level').classList.toggle('ok', okR);
  const fmt = v => Math.abs(v).toFixed(1).replace('.', ',') + '°';
  $('lv-roll').textContent = 'Neigung ' + fmt(roll);
  $('lv-pitch').textContent = 'Kippung ' + fmt(pitch) + (okP ? '' : pitch > 0 ? ' ↓' : ' ↑');
  $('lv-roll').classList.toggle('ok', okR);
  $('lv-pitch').classList.toggle('ok', okP);
}

/* ---------- Auslösen ---------- */
$('btn-shutter').onclick = () => {
  const v = $('video');
  if (!S.stream || !v.videoWidth) {
    toast('Kamera nicht bereit – alternativ „Mediathek“.');
    return;
  }
  S.newImg = captureVideoFrame(v, aspectOld());
  flash();
  goCompare();
};

function flash() {
  const f = $('align-frame');
  f.animate([{ filter: 'brightness(2.2)' }, { filter: 'brightness(1)' }], { duration: 250 });
}

$('btn-from-lib').onclick = () => $('file-new').click();
$('file-new').onchange = async e => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  try {
    S.newImg = await loadImageFile(file);
  } catch {
    toast('Foto konnte nicht geladen werden.');
    return;
  }
  goCompare();
  toast('Tipp: Mit „Feinjustieren“ exakt deckungsgleich machen.', 3200);
};

$('btn-align-back').onclick = () => show('start');

/* ================= Vergleichen ================= */

function goCompare() {
  S.t = IDENTITY();
  S.adjust = false;
  setEffect(S.effect);
  show('compare');
}

const preview = $('preview');
const pctx = preview.getContext('2d');
let pv = { cssW: 0, cssH: 0, W: 0, H: 0 }; // Einzelbild-Größe in Gerätepixeln

function currentEffect() { return S.adjust ? 'adjust' : S.effect; }

function layoutCompare() {
  if (!S.oldImg || !S.newImg) return;
  const a = aspectOld();
  // Einzelbild-Basismaße, daraus Gesamtseitenverhältnis
  const base = compositeSize(currentEffect(), 1000 * a, 1000);
  const { w, h } = fit($('compare-wrap'), base.w / base.h);
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  preview.style.width = w + 'px';
  preview.style.height = h + 'px';
  preview.width = Math.round(w * dpr);
  preview.height = Math.round(h * dpr);
  const scale = preview.width / base.w;
  pv = { cssW: w, cssH: h, W: 1000 * a * scale, H: 1000 * scale };
  renderPreview();
}

let raf = 0;
function renderPreview() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    if (!S.oldImg || !S.newImg) return;
    pctx.clearRect(0, 0, preview.width, preview.height);
    drawComposite(pctx, currentEffect(), S.oldImg, S.newImg, S.t, {
      wipe: S.wipe, fade: S.fade, blinkNew: S.blinkNew, adjustOpacity: S.adjustOpacity, handle: true,
    }, pv.W, pv.H);
  });
}

let blinkTimer = 0;
function setEffect(effect) {
  S.effect = effect;
  document.querySelectorAll('.effect').forEach(b => b.classList.toggle('active', b.dataset.effect === effect));
  $('fade-row').classList.toggle('hidden', effect !== 'fade' || S.adjust);
  clearInterval(blinkTimer);
  if (effect === 'blink' && !S.adjust) {
    blinkTimer = setInterval(() => { S.blinkNew = !S.blinkNew; renderPreview(); }, 700);
  }
  layoutCompare();
}

$('effects').onclick = e => {
  const b = e.target.closest('.effect');
  if (!b) return;
  if (S.adjust) setAdjust(false);
  setEffect(b.dataset.effect);
};

$('fade').oninput = e => { S.fade = e.target.value / 100; renderPreview(); };

function setAdjust(on) {
  S.adjust = on;
  $('btn-adjust').classList.toggle('on', on);
  $('btn-adjust').textContent = on ? 'Fertig' : 'Feinjustieren';
  $('adjust-row').classList.toggle('hidden', !on);
  $('adjust-hint').classList.toggle('hidden', !on);
  $('effects').classList.toggle('hidden', on);
  setEffect(S.effect);
}
$('btn-adjust').onclick = () => setAdjust(!S.adjust);
$('adjust-opacity').oninput = e => { S.adjustOpacity = e.target.value / 100; renderPreview(); };
$('btn-adjust-reset').onclick = () => { S.t = IDENTITY(); renderPreview(); };

$('btn-compare-back').onclick = () => {
  clearInterval(blinkTimer);
  if (S.adjust) setAdjust(false);
  show('align');
};

/* ---------- Gesten auf der Vorschau ---------- */
const pointers = new Map();
let gesture = null;

function wipeFromEvent(e) {
  const r = preview.getBoundingClientRect();
  S.wipe = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  renderPreview();
}

function pairInfo() {
  const [a, b] = [...pointers.values()];
  return {
    d: Math.hypot(b.x - a.x, b.y - a.y),
    ang: Math.atan2(b.y - a.y, b.x - a.x),
    mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2,
  };
}

preview.addEventListener('pointerdown', e => {
  preview.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (!S.adjust) {
    if (S.effect === 'wipe') wipeFromEvent(e);
    else if (S.effect === 'blink') { S.blinkNew = !S.blinkNew; renderPreview(); }
    return;
  }
  gesture = pointers.size >= 2 ? { type: 'pair', ...pairInfo() } : { type: 'pan', x: e.clientX, y: e.clientY };
});

preview.addEventListener('pointermove', e => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (!S.adjust) {
    if (S.effect === 'wipe') wipeFromEvent(e);
    return;
  }
  if (!gesture) return;
  const t = S.t;
  if (pointers.size >= 2) {
    const p = pairInfo();
    if (gesture.type === 'pair') {
      t.scale = Math.min(4, Math.max(0.5, t.scale * (p.d / gesture.d)));
      t.rot += p.ang - gesture.ang;
      t.tx += (p.mx - gesture.mx) / pv.cssW;
      t.ty += (p.my - gesture.my) / pv.cssH;
    }
    gesture = { type: 'pair', ...p };
  } else {
    if (gesture.type === 'pan') {
      t.tx += (e.clientX - gesture.x) / pv.cssW;
      t.ty += (e.clientY - gesture.y) / pv.cssH;
    }
    gesture = { type: 'pan', x: e.clientX, y: e.clientY };
  }
  renderPreview();
});

function endPointer(e) {
  pointers.delete(e.pointerId);
  if (pointers.size === 1) {
    const [p] = pointers.values();
    gesture = { type: 'pan', x: p.x, y: p.y };
  } else if (!pointers.size) gesture = null;
}
preview.addEventListener('pointerup', endPointer);
preview.addEventListener('pointercancel', endPointer);

// Feinjustierung am Desktop: Mausrad = Zoom
preview.addEventListener('wheel', e => {
  if (!S.adjust) return;
  e.preventDefault();
  S.t.scale = Math.min(4, Math.max(0.5, S.t.scale * Math.exp(-e.deltaY * 0.0015)));
  renderPreview();
}, { passive: false });

/* ================= Export ================= */

const sheet = $('sheet');
let result = null; // { files: File[] }

function sheetView(name) {
  ['menu', 'busy', 'result'].forEach(v => $('sheet-' + v).classList.toggle('hidden', v !== name));
}

const comboEffect = () => (S.effect === 'blink' ? 'side' : S.effect);
const effectNames = { wipe: 'Schieber', fade: 'Überblenden', side: 'Nebeneinander', stack: 'Untereinander' };

$('btn-export').onclick = () => {
  if (S.adjust) setAdjust(false);
  $('combo-desc').textContent = 'Effekt: ' + effectNames[comboEffect()];
  // Video-Effekt vorbelegen, passend zur Auswahl
  if (['wipe', 'fade', 'blink'].includes(S.effect)) selectSeg('seg-veffect', 'v', S.effect);
  sheetView('menu');
  sheet.classList.remove('hidden');
};

sheet.addEventListener('click', e => {
  if (e.target.closest('[data-close]') && !busy) closeSheet();
  if (e.target.closest('[data-back]')) sheetView('menu');
});
function closeSheet() {
  sheet.classList.add('hidden');
  clearResult();
}

function selectSeg(id, key, val) {
  const seg = $(id);
  seg.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset[key] === val));
  if (key === 'v') S.vEffect = val; else S.vSpeed = val;
}
$('seg-veffect').onclick = e => { const b = e.target.closest('button'); if (b) selectSeg('seg-veffect', 'v', b.dataset.v); };
$('seg-vspeed').onclick = e => { const b = e.target.closest('button'); if (b) selectSeg('seg-vspeed', 's', b.dataset.s); };

async function renderToBlob(effect) {
  const W = S.oldImg.width, H = S.oldImg.height;
  const size = compositeSize(effect, W, H);
  const c = makeCanvas(size.w, size.h);
  drawComposite(c.getContext('2d'), effect, S.oldImg, S.newImg, S.t,
    { wipe: S.wipe, fade: S.fade, blinkNew: true, handle: true }, W, H);
  const blob = await canvasToBlob(c, 'image/jpeg', 0.92);
  c.width = c.height = 1; // Speicher freigeben (iOS)
  return blob;
}

let busy = false;
document.querySelectorAll('[data-export]').forEach(btn => btn.addEventListener('click', async () => {
  if (busy) return;
  busy = true;
  const kind = btn.dataset.export;
  const ts = stamp();
  $('busy-title').textContent = kind === 'video' ? 'Video wird aufgenommen …' : 'Wird erstellt …';
  $('progress-bar').style.width = '0';
  sheetView('busy');
  try {
    let files;
    if (kind === 'new') {
      const b = await renderToBlob('new');
      files = [new File([b], `reshot-${ts}-nachher.jpg`, { type: 'image/jpeg' })];
    } else if (kind === 'singles') {
      const a = await renderToBlob('old');
      $('progress-bar').style.width = '50%';
      const b = await renderToBlob('new');
      files = [
        new File([a], `reshot-${ts}-vorher.jpg`, { type: 'image/jpeg' }),
        new File([b], `reshot-${ts}-nachher.jpg`, { type: 'image/jpeg' }),
      ];
    } else if (kind === 'combo') {
      const eff = comboEffect();
      const blob = await renderToBlob(eff);
      files = [new File([blob], `reshot-${ts}-${eff}.jpg`, { type: 'image/jpeg' })];
    } else {
      const { blob, ext } = await recordVideo({
        effect: S.vEffect, speed: S.vSpeed, oldImg: S.oldImg, newImg: S.newImg, t: S.t,
        W: S.oldImg.width, H: S.oldImg.height,
        onProgress: u => ($('progress-bar').style.width = Math.round(u * 100) + '%'),
      });
      files = [new File([blob], `reshot-${ts}-${S.vEffect}.${ext}`, { type: blob.type })];
    }
    $('progress-bar').style.width = '100%';
    showResult(files, kind);
  } catch (err) {
    console.error(err);
    toast(err.message || 'Export fehlgeschlagen.');
    sheetView('menu');
  } finally {
    busy = false;
  }
}));

function clearResult() {
  if (result) result.urls.forEach(u => URL.revokeObjectURL(u));
  result = null;
  $('result-preview').innerHTML = '';
}

function showResult(files, kind) {
  clearResult();
  const box = $('result-preview');
  const urls = files.map(f => URL.createObjectURL(f));
  box.classList.toggle('two', files.length === 2);
  files.forEach((f, i) => {
    let el;
    if (f.type.startsWith('video')) {
      el = document.createElement('video');
      Object.assign(el, { src: urls[i], autoplay: true, loop: true, muted: true, playsInline: true, controls: false });
      el.setAttribute('playsinline', '');
    } else {
      el = document.createElement('img');
      el.src = urls[i];
    }
    box.appendChild(el);
  });
  result = { files, urls };
  $('result-title').textContent =
    kind === 'new' ? 'Nachher-Foto' : kind === 'singles' ? 'Vorher & Nachher' : kind === 'combo' ? 'Vergleichsbild' : 'Video';
  sheetView('result');
}

// Teilen muss direkt auf einen Tipp folgen (iOS), daher eigener Knopf.
$('btn-share').onclick = async () => {
  if (!result) return;
  const { files, urls } = result;
  if (navigator.canShare?.({ files })) {
    try {
      await navigator.share({ files });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return;
      console.warn(err);
    }
  }
  // Fallback: Download
  files.forEach((f, i) => {
    const a = document.createElement('a');
    a.href = urls[i];
    a.download = f.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
  });
};

/* ================= Global ================= */

addEventListener('resize', () => {
  if ($('screen-align').classList.contains('active')) layoutAlign();
  if ($('screen-compare').classList.contains('active')) layoutCompare();
});

document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopCamera();
  else if ($('screen-align').classList.contains('active')) startCamera();
});

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
