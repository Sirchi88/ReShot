{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fmt = (n, d = 2) => Number(n).toLocaleString(`de-DE`, { maximumFractionDigits: d });
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Fortschritt ---------- */
const KEY = `voltwerk-v1`;
const blank = () => ({ xp: 0, seen: {}, quiz: {}, done: {}, best: {} });
let S = blank();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const RANKS = [[0, `Stift`], [60, `Azubi`], [200, `Junggeselle`], [400, `Geselle`], [700, `Vorarbeiter`], [1100, `Meister`], [1700, `Elektro-Legende`]];
function rankOf(xp) {
  let i = 0;
  while (i < RANKS.length - 1 && xp >= RANKS[i + 1][0]) i++;
  const c = RANKS[i], n = RANKS[i + 1];
  return { name: c[1], next: n ? n[1] : null, pct: n ? (xp - c[0]) / (n[0] - c[0]) * 100 : 100, need: n ? n[0] - xp : 0 };
}
let toastT;
function toast(msg) {
  const t = $(`#toast`);
  t.textContent = msg; t.classList.add(`show`);
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove(`show`), 1900);
}
function renderXP() {
  const r = rankOf(S.xp);
  $(`#xp`).innerHTML = `<span>${r.name}</span><div class="bar" aria-hidden="true"><i style="width:${r.pct}%"></i></div><b>${S.xp}</b><span>XP</span>`;
}
function addXP(n, why) {
  if (n <= 0) return;
  const before = rankOf(S.xp).name;
  S.xp += n; save(); renderXP();
  const after = rankOf(S.xp).name;
  toast(after !== before ? `Aufgestiegen: ${after}!` : `+${n} XP · ${why}`);
}

/* ---------- Animation (Stromfluss) ---------- */
let anims = [];
const reduce = matchMedia(`(prefers-reduced-motion: reduce)`).matches;
let lastT = 0;
function tick(t) {
  const dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0;
  lastT = t;
  if (!reduce) for (const a of anims) { a.off -= a.sp * dt; a.el.style.strokeDashoffset = a.off; }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

/* ---------- Bausteine ---------- */
const lampSvg = (x, y, i, b, on, gid, label) => `<g class="lamp" data-i="${i}" tabindex="0" role="button" aria-label="${label}">
${on && b > 0.01 ? `<circle cx="${x}" cy="${y}" r="${(30 + 42 * b).toFixed(1)}" fill="url(#${gid})" opacity="${b.toFixed(2)}"/>` : ``}
<circle class="ring" cx="${x}" cy="${y}" r="24" fill="#121214" stroke="${on ? `#f3f2ec` : `#6a6a70`}" stroke-width="3"${on ? `` : ` stroke-dasharray="5 5"`}/>
${on ? `<circle cx="${x}" cy="${y}" r="21" fill="#ffd400" opacity="${b.toFixed(2)}"/><path d="M${x - 17} ${y - 17}L${x + 17} ${y + 17}M${x + 17} ${y - 17}L${x - 17} ${y + 17}" stroke="${b > 0.5 ? `#0b0b0c` : `#f3f2ec`}" stroke-width="3"/>` : `<text x="${x}" y="${y + 5}" text-anchor="middle" style="font-size:14px;fill:#a9a8a0">leer</text>`}
<circle cx="${x}" cy="${y}" r="36" fill="transparent"/></g>`;
const glowDef = id => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#ffd400" stop-opacity=".85"/><stop offset="1" stop-color="#ffd400" stop-opacity="0"/></radialGradient></defs>`;
const battery = (U) => `<rect x="38" y="178" width="64" height="24" fill="#121214"/>
<line x1="45" y1="181" x2="95" y2="181" stroke="#f3f2ec" stroke-width="4"/>
<line x1="57" y1="199" x2="83" y2="199" stroke="#f3f2ec" stroke-width="9"/>
<text x="104" y="186">+</text><text x="104" y="210">−</text>
<text x="124" y="200">${fmt(U, 1)} V</text>`;

/* ---------- Schaltungs-Labor ---------- */
function circuitLab(root, pre) {
  const st = { mode: `reihe`, U: 12, R: [10, 20, 30], on: [true, true, true] };
  root.innerHTML = `<div class="lab">
<div class="labtop"><h3>Schaltungs-Labor</h3><div class="seg" role="group" aria-label="Schaltungsart"><button data-m="reihe">Reihe</button><button data-m="parallel">Parallel</button></div></div>
<svg class="circ" viewBox="0 0 600 340" role="img" aria-label="Stromkreis mit drei Lampen"></svg>
<div class="kpis"></div>
<div class="ctrls">
<label for="${pre}u">Spannung U <b id="${pre}uv"></b><input type="range" id="${pre}u" min="0" max="24" step="0.5" value="${st.U}"></label>
${[0, 1, 2].map(i => `<label for="${pre}r${i}">Lampe L${i + 1} <b id="${pre}rv${i}"></b><input type="range" id="${pre}r${i}" min="5" max="100" step="5" value="${st.R[i]}"></label>`).join(``)}
</div>
<div class="scroll"><table><thead><tr><th>Lampe</th><th class="n">R</th><th class="n">U</th><th class="n">I</th><th class="n">P</th></tr></thead><tbody></tbody></table></div>
<p class="small mute" style="margin:0">Tippe auf eine Lampe, um sie heraus- oder hineinzudrehen. Gleichspannung; Lampen vereinfacht als feste Widerstände.</p>
</div>`;
  const svg = $(`svg`, root);
  const sp = I => I > 0 ? Math.min(320, 25 + 60 * I) : 0;
  function calc() {
    const on = st.on, R = st.R, U = st.U;
    if (st.mode === `reihe`) {
      const closed = on.every(Boolean), Rg = R.reduce((a, b) => a + b, 0);
      const I = closed ? U / Rg : 0;
      return { I, Rg: closed ? Rg : Infinity, lamps: R.map((r, i) => ({ R: r, U: I * r, I, P: I * I * r })) };
    }
    const lamps = R.map((r, i) => { const I = on[i] ? U / r : 0; return { R: r, U, I, P: U * I }; });
    const G = R.reduce((a, r, i) => a + (on[i] ? 1 / r : 0), 0);
    return { I: lamps.reduce((a, l) => a + l.I, 0), Rg: G ? 1 / G : Infinity, lamps };
  }
  function draw(focusI) {
    const r = calc(), gid = pre + `g`, bright = l => Math.min(1, Math.sqrt(l.P / 8));
    let w = ``, s = ``, flows = [];
    if (st.mode === `reihe`) {
      const d = `M70 178 L70 60 L530 60 L530 290 L70 290 L70 202`;
      w += `<path class="w" d="${d}"/>`;
      if (r.I > 0) flows.push([d, sp(r.I)]);
      s += `<path d="M312 280 L292 290 L312 300z" fill="${r.I > 0 ? `#ffd400` : `#4a4a52`}"/>`;
      s += `<text x="300" y="328" text-anchor="middle">I = ${fmt(r.I, 3)} A</text>`;
      s += battery(st.U);
      [180, 300, 420].forEach((x, i) => {
        s += `<text x="${x}" y="24" text-anchor="middle">L${i + 1} · ${st.R[i]} Ω</text>`;
        s += lampSvg(x, 60, i, bright(r.lamps[i]), st.on[i], gid, `Lampe L${i + 1} ${st.on[i] ? `herausdrehen` : `eindrehen`}`);
      });
    } else {
      const xs = [220, 350, 480], Ii = r.lamps.map(l => l.I);
      w += `<path class="w" d="M70 178 L70 50 L480 50 L480 300 L70 300 L70 202"/><path class="w" d="M220 50 L220 300M350 50 L350 300"/>`;
      flows.push([`M70 178 L70 50 L220 50`, sp(r.I)], [`M220 50 L350 50`, sp(Ii[1] + Ii[2])], [`M350 50 L480 50`, sp(Ii[2])],
        [`M480 300 L350 300`, sp(Ii[2])], [`M350 300 L220 300`, sp(Ii[1] + Ii[2])], [`M220 300 L70 300 L70 202`, sp(r.I)]);
      xs.forEach((x, i) => flows.push([`M${x} 50 L${x} 300`, sp(Ii[i])]));
      flows = flows.filter(f => f[1] > 0);
      s += `<text x="100" y="34">I = ${fmt(r.I, 3)} A</text>`;
      s += battery(st.U);
      xs.forEach((x, i) => {
        s += `<text x="${x + 32}" y="170">L${i + 1}</text><text x="${x + 32}" y="194" style="font-size:16px;fill:#a9a8a0">${st.R[i]} Ω</text>`;
        s += lampSvg(x, 175, i, bright(r.lamps[i]), st.on[i], gid, `Lampe L${i + 1} ${st.on[i] ? `herausdrehen` : `eindrehen`}`);
      });
    }
    svg.innerHTML = glowDef(gid) + w + flows.map(f => `<path class="fl" d="${f[0]}"/>`).join(``) + s;
    anims = anims.filter(a => a.el.isConnected);
    $$(`.fl`, svg).forEach((el, k) => anims.push({ el, off: 0, sp: flows[k][1] }));
    $(`.kpis`, root).innerHTML = [[`Gesamtwiderstand`, isFinite(r.Rg) ? `${fmt(r.Rg, 1)} Ω` : `∞ (offen)`], [`Gesamtstrom`, `${fmt(r.I, 3)} A`], [`Gesamtleistung`, `${fmt(r.I * st.U, 2)} W`]].map(([a, b]) => `<div class="kpi"><span>${a}</span><b>${b}</b></div>`).join(``);
    $(`tbody`, root).innerHTML = r.lamps.map((l, i) => `<tr><td>L${i + 1}${st.on[i] ? `` : ` (leer)`}</td><td class="n">${l.R} Ω</td><td class="n">${fmt(l.U, 2)} V</td><td class="n">${fmt(l.I, 3)} A</td><td class="n">${fmt(l.P, 2)} W</td></tr>`).join(``);
    $(`#${pre}uv`).textContent = `${fmt(st.U, 1)} V`;
    st.R.forEach((v, i) => { $(`#${pre}rv${i}`).textContent = `${v} Ω`; });
    $$(`.seg button`, root).forEach(b => b.classList.toggle(`on`, b.dataset.m === st.mode));
    if (focusI != null) { const g = $(`.lamp[data-i="${focusI}"]`, svg); if (g) g.focus(); }
  }
  $$(`.seg button`, root).forEach(b => b.onclick = () => { st.mode = b.dataset.m; draw(); });
  $(`#${pre}u`).oninput = e => { st.U = +e.target.value; draw(); };
  [0, 1, 2].forEach(i => { $(`#${pre}r${i}`).oninput = e => { st.R[i] = +e.target.value; draw(); }; });
  const toggle = (g, kb) => { const i = +g.dataset.i; st.on[i] = !st.on[i]; draw(kb ? i : null); };
  svg.onclick = e => { const g = e.target.closest(`.lamp`); if (g) toggle(g); };
  svg.onkeydown = e => { const g = e.target.closest(`.lamp`); if (g && (e.key === `Enter` || e.key === ` `)) { e.preventDefault(); toggle(g, true); } };
  draw();
}

/* ---------- Lichtschalter-Labor ---------- */
function switchLab(root) {
  const MODES = { aus: [`Ausschaltung`, -1, `Ein Schalter im Außenleiter L schaltet die Lampe von einer Stelle.`], wechsel: [`Wechsel`, 0, `Zwei Wechselschalter, verbunden über zwei korrespondierende Leiter. Licht an, wenn beide auf denselben Leiter zeigen.`], kreuz: [`Kreuz (3 Stellen)`, 1, `Der Kreuzschalter in der Mitte vertauscht die korrespondierenden Leiter.`], kreuz2: [`Kreuz (4 Stellen)`, 2, `Zwei Kreuzschalter zwischen den Wechselschaltern: vier Schaltstellen.`] };
  const st = { mode: `wechsel`, s1: 0, s2: 1, kz: [0, 0], on1: 0 };
  root.innerHTML = `<div class="panel"><div class="labtop"><h3>Lichtschalter-Labor</h3></div>
<div class="chips" role="group" aria-label="Schaltung wählen">${Object.entries(MODES).map(([k, m]) => `<button class="chip" data-m="${k}">${m[0]}</button>`).join(``)}</div>
<svg class="circ" viewBox="0 0 640 270" role="img" aria-label="Schaltplan der Lichtschaltung"></svg>
<div class="row" id="swBtns"></div>
<p class="small mute" style="margin:0" id="swTxt"></p></div>`;
  const svg = $(`svg`, root);
  const Y = `#ffd400`, G = `#4a4a52`, W = `#f3f2ec`;
  const ln = (x1, y1, x2, y2, c, w = 5) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="#121214" stroke="${W}" stroke-width="3"/>`;
  const hit = (x, y, w, h, id, label) => `<rect class="swh" data-sw="${id}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent" tabindex="0" role="button" aria-label="${label}" style="cursor:pointer"/>`;
  function flip(id) {
    if (id === `a`) st.on1 ^= 1; else if (id === `w1`) st.s1 ^= 1; else if (id === `w2`) st.s2 ^= 1; else st.kz[+id.slice(1)] ^= 1;
    draw();
  }
  function draw() {
    const k = MODES[st.mode][1];
    let s = glowDef(`swg`), on, lampX, btns = [];
    if (k < 0) {
      on = !!st.on1; lampX = 360;
      s += ln(30, 130, 150, 130, Y) + ln(220, 130, lampX - 24, 130, on ? Y : G);
      s += ln(150, 130, on ? 215 : 205, on ? 130 : 98, Y, 6) + dot(150, 130) + dot(220, 130);
      s += `<text x="185" y="70" text-anchor="middle">S1</text>` + hit(130, 80, 110, 80, `a`, `Schalter S1 umschalten`);
      btns.push([`a`, `S1 · Ausschalter`, on ? `an` : `aus`]);
    } else {
      const W2x = k ? 200 + k * 130 : 260, C2 = W2x + 50;
      lampX = C2 + 80;
      const yy = r => r ? 170 : 90;
      let r = st.s1, prevX = 150;
      s += ln(30, 130, 100, 130, Y);
      for (let j = 0; j < k; j++) {
        const kx = 200 + j * 130;
        s += ln(prevX, 90, kx, 90, r === 0 ? Y : G) + ln(prevX, 170, kx, 170, r === 1 ? Y : G);
        s += `<rect x="${kx - 12}" y="66" width="94" height="128" rx="10" fill="none" stroke="#323238" stroke-width="2" stroke-dasharray="6 5"/>`;
        if (st.kz[j]) s += ln(kx, 90, kx + 70, 170, r === 0 ? Y : G) + ln(kx, 170, kx + 70, 90, r === 1 ? Y : G);
        else s += ln(kx, 90, kx + 70, 90, r === 0 ? Y : G) + ln(kx, 170, kx + 70, 170, r === 1 ? Y : G);
        s += dot(kx, 90) + dot(kx, 170) + dot(kx + 70, 90) + dot(kx + 70, 170);
        s += `<text x="${kx + 35}" y="52" text-anchor="middle">K${j + 1}</text>` + hit(kx - 12, 66, 94, 128, `k${j}`, `Kreuzschalter K${j + 1} umschalten`);
        btns.push([`k${j}`, `K${j + 1} · Kreuzschalter`, st.kz[j] ? `gekreuzt` : `gerade`]);
        r ^= st.kz[j]; prevX = kx + 70;
      }
      s += ln(prevX, 90, W2x, 90, r === 0 ? Y : G) + ln(prevX, 170, W2x, 170, r === 1 ? Y : G);
      on = r === st.s2;
      s += ln(100, 130, 150, yy(st.s1), Y, 6) + dot(100, 130) + dot(150, 90) + dot(150, 170);
      s += ln(C2, 130, W2x, yy(st.s2), on ? Y : G, 6) + dot(C2, 130) + dot(W2x, 90) + dot(W2x, 170);
      s += ln(C2, 130, lampX - 24, 130, on ? Y : G);
      s += `<text x="125" y="52" text-anchor="middle">S1</text><text x="${W2x + 25}" y="52" text-anchor="middle">S2</text>`;
      s += hit(80, 66, 90, 128, `w1`, `Wechselschalter S1 umschalten`) + hit(W2x - 20, 66, 90, 128, `w2`, `Wechselschalter S2 umschalten`);
      btns.unshift([`w1`, `S1 · Wechselschalter`, st.s1 ? `unten` : `oben`]);
      btns.push([`w2`, `S2 · Wechselschalter`, st.s2 ? `unten` : `oben`]);
    }
    s += ln(lampX, 154, lampX, 235, on ? W : G) + ln(lampX, 235, 30, 235, on ? W : G);
    s += `<text x="10" y="137">L</text><text x="10" y="242">N</text>`;
    s += lampSvg(lampX, 130, 0, on ? 1 : 0, true, `swg`, `Lampe`).replace(`tabindex="0" role="button"`, `role="img"`);
    s += `<text x="${lampX}" y="94" text-anchor="middle" style="fill:${on ? Y : `#a9a8a0`}">${on ? `AN` : `AUS`}</text>`;
    s += `<text x="${lampX + 34}" y="262" text-anchor="end" style="font-size:14px;fill:#a9a8a0">gelb = führt Spannung</text>`;
    svg.innerHTML = s;
    $(`#swBtns`, root).innerHTML = btns.map(([id, n, v]) => `<button class="btn ghost" data-sw="${id}">${n}: <b style="color:var(--y)">${v}</b></button>`).join(``);
    $(`#swTxt`, root).textContent = MODES[st.mode][2];
    $$(`.chip`, root).forEach(c => c.classList.toggle(`on`, c.dataset.m === st.mode));
  }
  root.addEventListener(`click`, e => {
    const c = e.target.closest(`.chip`); if (c) { st.mode = c.dataset.m; draw(); return; }
    const b = e.target.closest(`[data-sw]`); if (b) { const id = b.dataset.sw; flip(id); const nb = $(`button[data-sw="${id}"]`, root); if (b.tagName === `BUTTON` && nb) nb.focus(); }
  });
  svg.addEventListener(`keydown`, e => { const h = e.target.closest(`.swh`); if (h && (e.key === `Enter` || e.key === ` `)) { e.preventDefault(); const id = h.dataset.sw; flip(id); const n = $(`.swh[data-sw="${id}"]`, svg); if (n) n.focus(); } });
  draw();
}

/* ---------- Ohm-Rechner ---------- */
function ohmCalc(root) {
  const F = [[`U`, `Spannung U`, `V`], [`I`, `Strom I`, `A`], [`R`, `Widerstand R`, `Ω`], [`P`, `Leistung P`, `W`]];
  root.innerHTML = `<div class="panel"><h3>Ohm-Rechner</h3><p class="mute small" style="margin:0">Zwei beliebige Werte eingeben – die anderen beiden werden berechnet.</p>
<div class="fields">${F.map(([k, n, u]) => `<label for="o${k}">${n} in ${u}<input type="text" inputmode="decimal" id="o${k}" autocomplete="off"></label>`).join(``)}</div>
<div class="row"><button class="btn" id="oGo">Berechnen</button><button class="btn ghost" id="oClr">Leeren</button></div>
<div class="out" id="oOut"></div></div>`;
  let order = [`U`, `P`];
  const num = k => { const v = parseFloat($(`#o${k}`).value.replace(`,`, `.`)); return isFinite(v) && v > 0 ? v : null; };
  F.forEach(([k]) => { $(`#o${k}`).oninput = () => { $(`#o${k}`).classList.remove(`got`); order = order.filter(x => x !== k); if (num(k) != null) order.push(k); }; });
  function go() {
    const known = order.filter(k => num(k) != null).slice(-2);
    if (known.length < 2) { $(`#oOut`).innerHTML = `Bitte zwei positive Werte eingeben.`; return; }
    const v = {}; known.forEach(k => v[k] = num(k));
    const has = k => known.includes(k);
    let f = ``;
    if (has(`U`) && has(`I`)) { v.R = v.U / v.I; v.P = v.U * v.I; f = `R = U / I · P = U · I`; }
    else if (has(`U`) && has(`R`)) { v.I = v.U / v.R; v.P = v.U ** 2 / v.R; f = `I = U / R · P = U² / R`; }
    else if (has(`U`) && has(`P`)) { v.I = v.P / v.U; v.R = v.U ** 2 / v.P; f = `I = P / U · R = U² / P`; }
    else if (has(`I`) && has(`R`)) { v.U = v.I * v.R; v.P = v.I ** 2 * v.R; f = `U = R · I · P = I² · R`; }
    else if (has(`I`) && has(`P`)) { v.U = v.P / v.I; v.R = v.P / v.I ** 2; f = `U = P / I · R = P / I²`; }
    else { v.U = Math.sqrt(v.P * v.R); v.I = Math.sqrt(v.P / v.R); f = `U = √(P · R) · I = √(P / R)`; }
    F.forEach(([k]) => { if (!has(k)) { const el = $(`#o${k}`); el.value = fmt(v[k], 3); el.classList.add(`got`); } });
    $(`#oOut`).innerHTML = `<b>${f}</b><br>U = ${fmt(v.U, 3)} V · I = ${fmt(v.I, 3)} A · R = ${fmt(v.R, 3)} Ω · P = ${fmt(v.P, 3)} W`;
  }
  $(`#oGo`).onclick = go;
  root.addEventListener(`keydown`, e => { if (e.key === `Enter` && e.target.tagName === `INPUT`) go(); });
  $(`#oClr`).onclick = () => { F.forEach(([k]) => { const el = $(`#o${k}`); el.value = ``; el.classList.remove(`got`); }); order = []; $(`#oOut`).textContent = `Leer. Zwei Werte eingeben.`; };
  $(`#oU`).value = `230`; $(`#oP`).value = `2000`; go();
}

/* ---------- Leitungs-Check ---------- */
function dropCalc(root) {
  const IZ1 = { 1.5: 19.5, 2.5: 27, 4: 36, 6: 46, 10: 63, 16: 85 }, IZ3 = { 1.5: 17.5, 2.5: 24, 4: 32, 6: 41, 10: 57, 16: 76 };
  const AS = [1.5, 2.5, 4, 6, 10, 16];
  root.innerHTML = `<div class="panel"><h3>Leitungs-Check</h3><p class="mute small" style="margin:0">Spannungsfall und Belastbarkeit grob prüfen (cos φ = 1).</p>
<div class="fields">
<label for="dN">Netz<select id="dN"><option value="1">Wechselstrom 230 V</option><option value="3">Drehstrom 400 V</option></select></label>
<label for="dL">Länge (einfach) in m<input type="number" id="dL" min="1" value="25"></label>
<label for="dI">Strom in A<input type="number" id="dI" min="0.1" step="0.1" value="16"></label>
<label for="dA">Querschnitt<select id="dA">${AS.map(a => `<option value="${a}"${a === 1.5 ? ` selected` : ``}>${fmt(a)} mm²</option>`).join(``)}</select></label>
<label for="dM">Material<select id="dM"><option value="56">Kupfer (κ = 56)</option><option value="35">Aluminium (κ = 35)</option></select></label>
</div>
<div id="dOut"></div></div>`;
  function go() {
    const n = +$(`#dN`).value, l = +$(`#dL`).value || 0, I = +$(`#dI`).value || 0, A = +$(`#dA`).value, k = +$(`#dM`).value;
    const f = n === 3 ? Math.sqrt(3) : 2, Un = n === 3 ? 400 : 230;
    const du = f * l * I / (k * A), pct = du / Un * 100;
    const ok = pct <= 3;
    const minA = AS.find(a => f * l * I / (k * a) / Un * 100 <= 3);
    const iz = k === 56 ? (n === 3 ? IZ3 : IZ1)[A] : null;
    $(`#dOut`).innerHTML = `<div class="kpis"><div class="kpi"><span>Spannungsfall</span><b>${fmt(du, 2)} V</b></div><div class="kpi"><span>Anteil</span><b style="color:${ok ? `var(--y)` : `var(--red)`}">${fmt(pct, 2)} %</b></div><div class="kpi"><span>Iz Richtwert</span><b>${iz ? fmt(iz, 1) + ` A` : `–`}</b></div></div>
<div class="bars" style="margin-top:12px"><div class="br"><div class="bl"><span>Spannungsfall gegenüber 3 %-Grenze</span><b>${fmt(pct, 1)} / 3 %</b></div><div class="bt"><i style="width:${Math.min(100, pct / 6 * 100)}%;background:${ok ? `var(--y)` : `var(--red)`}"></i></div></div></div>
<div class="out">${ok ? `<b>Passt.</b> Unter 3 % Spannungsfall.` : `<b style="color:var(--red)">Zu viel Spannungsfall.</b> ${minA ? `Ab ${fmt(minA)} mm² wären es unter 3 %.` : `Selbst 16 mm² reichen nicht – Leitung kürzen.`}`}
${iz ? (I > iz ? `<br><b style="color:var(--red)">Achtung:</b> ${fmt(I)} A liegt über der Belastbarkeit von etwa ${fmt(iz, 1)} A.` : `<br>Belastbarkeit ca. ${fmt(iz, 1)} A (Verlegeart C, ${n === 3 ? `drei` : `zwei`} belastete Adern).`) : `<br>Belastbarkeits-Richtwert nur für Kupfer hinterlegt.`}
<br><span class="small mute">ΔU = ${n === 3 ? `√3` : `2`} · ${fmt(l)} m · ${fmt(I)} A / (${k} · ${fmt(A)} mm²)</span></div>`;
  }
  $$(`input,select`, root).forEach(el => el.oninput = go);
  go();
}

/* ---------- Quiz ---------- */
function runQuiz(root, items, onDone, opts = {}) {
  const qs = items.map(it => ({ ...it, order: shuffle(it.a.map((_, i) => i)) }));
  let i = 0, score = 0;
  const wrong = [];
  function show() {
    if (i >= qs.length) return finish();
    const it = qs[i];
    root.innerHTML = `<div class="quiz"><div class="qhead"><span>Frage ${i + 1} von ${qs.length}${it.m ? ` · ${it.m}` : ``}</span><span>${score} richtig</span></div>
<div class="bar"><i style="width:${i / qs.length * 100}%"></i></div>
<h3 class="qq">${it.q}</h3>
<div class="opts">${it.order.map(k => `<button class="opt" data-k="${k}">${it.a[k]}</button>`).join(``)}</div>
<div class="fb" hidden></div></div>`;
    $$(`.opt`, root).forEach(b => b.onclick = () => answer(+b.dataset.k));
  }
  function answer(k) {
    const it = qs[i], ok = k === 0;
    if (ok) score++; else wrong.push(it);
    $$(`.opt`, root).forEach(b => { b.disabled = true; const bk = +b.dataset.k; if (bk === 0) b.classList.add(`ok`); else if (bk === k) b.classList.add(`bad`); });
    const fb = $(`.fb`, root);
    fb.hidden = false; fb.className = `fb ${ok ? `ok` : `bad`}`;
    fb.innerHTML = `<b>${ok ? `Richtig!` : `Leider falsch.`}</b><p>${it.x}</p><button class="btn" id="qNext">${i === qs.length - 1 ? `Zur Auswertung` : `Nächste Frage →`}</button>`;
    const nb = $(`#qNext`, root); nb.onclick = () => { i++; show(); }; nb.focus();
  }
  function finish() {
    const n = qs.length, pct = Math.round(score / n * 100);
    onDone && onDone(score, n);
    root.innerHTML = `<div class="result"><div class="big">${score}/${n}</div><h3>${pct >= 90 ? `Stark – sitzt!` : pct >= 70 ? `Bestanden!` : `Noch nicht ganz – lies nochmal nach.`}</h3>
${wrong.length ? `<div class="wrong">${wrong.map(w => `<div><b>${w.q}</b><br><span class="mute">Richtig: ${w.a[0]}. ${w.x}</span></div>`).join(``)}</div>` : `<p>Alles richtig. Sauber verdrahtet.</p>`}
<div class="row"><button class="btn ghost" id="qAgain">Nochmal</button>${opts.next ? `<a class="btn" href="#m-${opts.next.id}">Weiter: ${opts.next.t}</a>` : ``}${opts.extra || ``}</div></div>`;
    $(`#qAgain`, root).onclick = () => runQuiz(root, opts.reroll ? opts.reroll() : items, onDone, opts);
  }
  show();
}
const toQ = (q, m) => ({ q: q[0], a: q[1], x: q[2], m });

/* ---------- Rechentrainer ---------- */
const GEN = [
{ n: `Ohmsches Gesetz`, f() {
  const t = pick([0, 1, 2]);
  if (t === 0) { const U = pick([12, 24, 230]), R = pick(U === 230 ? [23, 46, 115, 92, 10] : [2, 3, 4, 6, 8, 12]); return { q: `An einem Widerstand von ${fmt(R)} Ω liegen ${U} V. Wie groß ist der Strom?`, a: U / R, u: `A`, s: `I = U / R = ${U} V / ${fmt(R)} Ω = ${fmt(U / R)} A` }; }
  if (t === 1) { const I = pick([0.5, 1, 2, 2.5, 4, 5, 10]); return { q: `Ein Verbraucher an 230 V nimmt ${fmt(I)} A auf. Wie groß ist sein Widerstand?`, a: 230 / I, u: `Ω`, s: `R = U / I = 230 V / ${fmt(I)} A = ${fmt(230 / I)} Ω` }; }
  const R = pick([4, 6, 8, 12, 15, 20]), I = pick([0.5, 1, 1.5, 2]); return { q: `Durch einen Widerstand von ${R} Ω fließen ${fmt(I)} A. Welche Spannung fällt ab?`, a: R * I, u: `V`, s: `U = R · I = ${R} Ω · ${fmt(I)} A = ${fmt(R * I)} V` }; } },
{ n: `Leistung`, f() {
  if (Math.random() < 0.5) { const [d, P] = pick([[`Wasserkocher`, 2000], [`Föhn`, 1800], [`Staubsauger`, 800], [`Toaster`, 920], [`Mikrowelle`, 1150], [`Heizlüfter`, 2300]]); return { q: `${d} mit ${P} W an 230 V: Welcher Strom fließt?`, a: P / 230, u: `A`, s: `I = P / U = ${P} W / 230 V = ${fmt(P / 230)} A` }; }
  const R = pick([23, 46, 52.9, 115]); return { q: `Ein Heizwiderstand mit ${fmt(R)} Ω liegt an 230 V. Welche Leistung nimmt er auf?`, a: 230 * 230 / R, u: `W`, s: `P = U² / R = (230 V)² / ${fmt(R)} Ω = ${fmt(230 * 230 / R, 0)} W` }; } },
{ n: `Stromkosten`, f() {
  const [d, P] = pick([[`Fernseher`, 120], [`Gaming-PC`, 250], [`Wäschetrockner`, 2500], [`Aquarium-Heizung`, 100], [`Heizlüfter`, 2000]]), h = pick([1, 2, 3, 4, 6]), days = pick([30, 365]);
  const W = P * h * days / 1000, c = W * 0.35;
  return { q: `${d}: ${P} W, ${h} h pro Tag, ${days} Tage. Was kostet das bei 0,35 €/kWh?`, a: c, u: `€`, s: `W = ${P} W · ${h} h · ${days} = ${fmt(W)} kWh → ${fmt(W)} kWh · 0,35 €/kWh = ${fmt(c)} €` }; } },
{ n: `Reihe & Parallel`, f() {
  const t = pick([0, 1, 2]);
  if (t === 0) { const r = [pick([10, 22, 33, 47]), pick([47, 68, 100]), pick([100, 150, 220])], s = r[0] + r[1] + r[2]; return { q: `R₁ = ${r[0]} Ω, R₂ = ${r[1]} Ω und R₃ = ${r[2]} Ω liegen in Reihe. Gesamtwiderstand?`, a: s, u: `Ω`, s: `R = ${r.join(` + `)} = ${s} Ω` }; }
  if (t === 1) { const [a, b] = pick([[10, 10], [20, 30], [60, 30], [100, 100], [12, 6], [40, 60], [30, 60], [100, 150], [4, 12]]), R = a * b / (a + b); return { q: `${a} Ω liegen parallel zu ${b} Ω. Gesamtwiderstand?`, a: R, u: `Ω`, s: `R = R₁·R₂ / (R₁+R₂) = ${a * b} / ${a + b} = ${fmt(R)} Ω` }; }
  const U = pick([12, 24]), [a, b] = pick([[1, 2], [2, 4], [10, 20], [30, 10], [5, 15], [47, 47]]), u2 = U * b / (a + b);
  return { q: `Spannungsteiler: ${U} V an R₁ = ${a} Ω und R₂ = ${b} Ω in Reihe. Welche Spannung liegt an R₂?`, a: u2, u: `V`, s: `U₂ = U · R₂ / (R₁+R₂) = ${U} V · ${b} / ${a + b} = ${fmt(u2)} V` }; } },
{ n: `LED-Vorwiderstand`, f() {
  const U = pick([5, 9, 12, 24]), [c, ul] = pick([[`rote`, 2], [`grüne`, 2.2], [`weiße`, 3], [`blaue`, 3]]), I = pick([10, 20]), R = (U - ul) / (I / 1000);
  return { q: `${U} V Versorgung, ${c} LED (${fmt(ul)} V), ${I} mA. Welcher Vorwiderstand ist nötig?`, a: R, u: `Ω`, s: `R = (U − U_LED) / I = (${U} − ${fmt(ul)}) V / ${fmt(I / 1000, 3)} A = ${fmt(R)} Ω` }; } },
{ n: `Spannungsfall`, f() {
  const l = pick([10, 15, 20, 25, 30, 40]), I = pick([10, 13, 16]), A = pick([1.5, 2.5]), d = 2 * l * I / (56 * A);
  return { q: `Wechselstromleitung: ${l} m lang, ${I} A, ${fmt(A)} mm² Kupfer (κ = 56), cos φ = 1. Wie groß ist der Spannungsfall?`, a: d, u: `V`, s: `ΔU = 2 · l · I / (κ · A) = 2 · ${l} · ${I} / (56 · ${fmt(A)}) = ${fmt(d)} V (${fmt(d / 230 * 100, 1)} %)` }; } },
{ n: `Absicherung & Drehstrom`, f() {
  if (Math.random() < 0.5) { const In = pick([6, 10, 13, 16, 20, 25, 32]), c = pick([`B`, `C`]), m = c === `B` ? 5 : 10, Z = 230 / (m * In); return { q: `Wie groß darf die Schleifenimpedanz für einen ${c}${In} an 230 V höchstens sein? (I<sub>a</sub> = ${m} · I<sub>n</sub>)`, a: Z, u: `Ω`, s: `I_a = ${m} · ${In} A = ${m * In} A → Z_s ≤ 230 V / ${m * In} A = ${fmt(Z, 3)} Ω` }; }
  const I = pick([10, 16, 20, 25, 32]), P = Math.sqrt(3) * 400 * I / 1000; return { q: `Ein Drehstromverbraucher (400 V, cos φ = 1) nimmt ${I} A je Außenleiter auf. Welche Leistung in kW?`, a: P, u: `kW`, s: `P = √3 · 400 V · ${I} A = ${fmt(P)} kW` }; } }
];
function trainer(root) {
  let topic = -1, cur = null, checked = false, ok = 0, n = 0, streak = 0;
  root.innerHTML = `<div class="panel"><h3>Rechentrainer</h3>
<div class="chips" id="tTop"><button class="chip on" data-t="-1">Alles</button>${GEN.map((g, i) => `<button class="chip" data-t="${i}">${g.n}</button>`).join(``)}</div>
<div class="task" id="tQ"></div>
<div class="row"><label for="tA" class="mute small" style="flex:1 1 180px">Deine Antwort <span id="tU"></span><input type="text" inputmode="decimal" id="tA" autocomplete="off"></label></div>
<div class="row"><button class="btn" id="tGo">Prüfen</button><button class="btn ghost" id="tNx">Andere Aufgabe</button></div>
<div class="out" id="tOut" hidden></div>
<div class="score"><span>Richtig <b id="tOk">0</b> von <b id="tN">0</b></span><span>Serie <b id="tS">0</b></span><span>Beste Serie <b id="tB">${S.best.streak || 0}</b></span></div></div>`;
  function next() {
    const g = topic < 0 ? pick(GEN) : GEN[topic];
    cur = g.f(); checked = false;
    $(`#tQ`).innerHTML = cur.q; $(`#tU`).textContent = `in ${cur.u}`;
    const inp = $(`#tA`); inp.value = ``; inp.classList.remove(`got`);
    $(`#tOut`).hidden = true; $(`#tGo`).textContent = `Prüfen`;
  }
  function check() {
    if (checked) return next();
    const v = parseFloat($(`#tA`).value.replace(`,`, `.`));
    if (!isFinite(v)) { $(`#tOut`).hidden = false; $(`#tOut`).textContent = `Bitte eine Zahl eingeben (Komma oder Punkt geht).`; return; }
    const good = Math.abs(v - cur.a) <= Math.max(0.02 * Math.abs(cur.a), 0.011);
    checked = true; n++;
    if (good) { ok++; streak++; addXP(3, `Rechnung`); if (streak > (S.best.streak || 0)) { S.best.streak = streak; save(); } } else streak = 0;
    $(`#tOut`).hidden = false;
    $(`#tOut`).innerHTML = `<b style="color:${good ? `var(--y)` : `var(--red)`}">${good ? `Richtig!` : `Nicht ganz.`}</b> Ergebnis: <b>${fmt(cur.a, 3)} ${cur.u}</b><br><span class="mute">${cur.s}</span>`;
    $(`#tGo`).textContent = `Nächste Aufgabe →`;
    $(`#tOk`).textContent = ok; $(`#tN`).textContent = n; $(`#tS`).textContent = streak; $(`#tB`).textContent = S.best.streak || 0;
  }
  $(`#tTop`).onclick = e => { const c = e.target.closest(`.chip`); if (!c) return; topic = +c.dataset.t; $$(`#tTop .chip`).forEach(x => x.classList.toggle(`on`, x === c)); next(); };
  $(`#tGo`).onclick = check; $(`#tNx`).onclick = next;
  $(`#tA`).onkeydown = e => { if (e.key === `Enter`) check(); };
  next();
}

/* ---------- Farbcode ---------- */
const COL = [[`schwarz`, `#141414`], [`braun`, `#7b4a1e`], [`rot`, `#d6261b`], [`orange`, `#ff7f00`], [`gelb`, `#ffd400`], [`grün`, `#1a9e3a`], [`blau`, `#1f5fd6`], [`violett`, `#8a3fd1`], [`grau`, `#8a8a8a`], [`weiß`, `#f5f5f5`]];
const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
const ohmStr = v => v >= 1e6 ? fmt(v / 1e6) + ` MΩ` : v >= 1e3 ? fmt(v / 1e3) + ` kΩ` : fmt(v) + ` Ω`;
function colorTrainer(root) {
  let ok = 0, n = 0, done = false, cur;
  root.innerHTML = `<div class="panel"><h3>Farbcode-Trainer</h3><p class="mute small" style="margin:0">Welchen Wert hat dieser Widerstand? Ringe von links lesen.</p>
<svg class="res" viewBox="0 0 400 120" role="img" aria-label="Widerstand mit Farbringen"></svg>
<div class="opts" id="cO" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))"></div>
<div class="out" id="cF" hidden></div>
<div class="row"><button class="btn ghost" id="cN">Nächster Widerstand</button><span class="score">Richtig <b id="cS">0</b> von <b id="cT">0</b></span></div></div>`;
  function next() {
    const d = pick(E12), m = pick([0, 1, 2, 3, 4]), v = d * 10 ** m, tol = pick([[`gold`, `#c9a227`, `5 %`], [`silber`, `#c0c0c0`, `10 %`]]);
    const d1 = Math.floor(d / 10), d2 = d % 10;
    const cand = new Set([v]);
    const swapped = (d2 * 10 + d1) * 10 ** m;
    [v * 10, m ? v / 10 : v * 100, d2 ? swapped : null, pick(E12) * 10 ** m, v * 100].forEach(x => { if (x && cand.size < 4) cand.add(x); });
    while (cand.size < 4) cand.add(pick(E12) * 10 ** pick([0, 1, 2, 3, 4]));
    cur = { v, bands: [d1, d2, m], tol };
    done = false;
    const bx = [140, 172, 204];
    $(`svg`, root).innerHTML = `<line x1="0" y1="60" x2="400" y2="60" stroke="#8a8a8a" stroke-width="6"/><rect x="100" y="28" width="200" height="64" rx="26" fill="#d9c3a0"/>${cur.bands.map((b, i) => `<rect x="${bx[i]}" y="28" width="18" height="64" fill="${COL[b][1]}"/>`).join(``)}<rect x="262" y="28" width="18" height="64" fill="${tol[1]}"/>`;
    $(`#cO`).innerHTML = shuffle([...cand]).map(x => `<button class="opt" data-v="${x}">${ohmStr(x)}</button>`).join(``);
    $(`#cF`).hidden = true;
  }
  $(`#cO`).onclick = e => {
    const b = e.target.closest(`.opt`); if (!b || done) return;
    done = true; n++;
    const good = +b.dataset.v === cur.v;
    if (good) { ok++; addXP(2, `Farbcode`); }
    $$(`#cO .opt`).forEach(x => { x.disabled = true; if (+x.dataset.v === cur.v) x.classList.add(`ok`); else if (x === b) x.classList.add(`bad`); });
    const [a, c, m] = cur.bands;
    $(`#cF`).hidden = false;
    $(`#cF`).innerHTML = `<b style="color:${good ? `var(--y)` : `var(--red)`}">${good ? `Richtig!` : `Daneben.`}</b> ${COL[a][0]} = ${a}, ${COL[c][0]} = ${c}, ${COL[m][0]} = × ${fmt(10 ** m)}, ${cur.tol[0]} = ± ${cur.tol[2]} → <b>${ohmStr(cur.v)}</b>`;
    $(`#cS`).textContent = ok; $(`#cT`).textContent = n;
  };
  $(`#cN`).onclick = next;
  next();
}

/* ---------- Blitzrunde ---------- */
function blitz(root) {
  let timer = null;
  function intro(last) {
    root.innerHTML = `<div class="panel"><h3>Blitzrunde</h3><p style="margin:0">60 Sekunden, so viele Aussagen wie möglich: Stimmt das oder nicht?</p>
${last || ``}<div class="row"><button class="btn" id="bGo">${last ? `Nochmal` : `Start`}</button><span class="score">Rekord <b>${S.best.blitz || 0}</b></span></div></div>`;
    $(`#bGo`, root).onclick = play;
  }
  function play() {
    let list = shuffle(BLITZ), i = 0, score = 0, left = 60;
    const miss = [];
    root.innerHTML = `<div class="panel" id="bP"><div class="row" style="justify-content:space-between"><div class="timer" id="bT">60</div><div class="score">Punkte <b id="bS">0</b></div></div>
<div class="stmt" id="bQ"></div><div class="tf"><button class="btn" id="bY">Stimmt</button><button class="btn ghost" id="bN">Stimmt nicht</button></div></div>`;
    const P = $(`#bP`, root);
    const show = () => { if (i >= list.length) { list = shuffle(BLITZ); i = 0; } $(`#bQ`, root).textContent = list[i][0]; };
    const ans = v => {
      const it = list[i], good = it[1] === v;
      if (good) score++; else miss.push(it);
      P.classList.remove(`flash-ok`, `flash-bad`); void P.offsetWidth; P.classList.add(good ? `flash-ok` : `flash-bad`);
      $(`#bS`, root).textContent = score; i++; show();
    };
    $(`#bY`, root).onclick = () => ans(true); $(`#bN`, root).onclick = () => ans(false);
    show();
    clearInterval(timer);
    const end = Date.now() + 60000;
    timer = setInterval(() => {
      if (!root.isConnected) return clearInterval(timer);
      left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      $(`#bT`, root).textContent = left;
      if (left <= 0) {
        clearInterval(timer);
        const rec = score > (S.best.blitz || 0);
        if (rec) { S.best.blitz = score; save(); }
        addXP(score, `Blitzrunde`);
        intro(`<div class="big">${score}</div><p style="margin:0">${rec ? `Neuer Rekord!` : `Punkte in 60 Sekunden.`}</p>${miss.length ? `<div class="wrong">${miss.slice(0, 8).map(m => `<div><b>${m[0]}</b><br><span class="mute">${m[1] ? `Stimmt.` : `Stimmt nicht.`} ${m[2]}</span></div>`).join(``)}</div>` : ``}`);
      }
    }, 200);
  }
  intro();
}

/* ---------- Regel-Puzzle ---------- */
function rulesGame(root) {
  function start() {
    let placed = 0, err = 0;
    const order = shuffle(RULES.map((r, i) => i));
    root.innerHTML = `<div class="panel"><h3>Die 5 Sicherheitsregeln</h3><p class="mute small" style="margin:0">Tippe die Regeln in der richtigen Reihenfolge an.</p>
<div class="order">${order.map(i => `<button data-i="${i}">${RULES[i]}</button>`).join(``)}</div><div class="out" id="rO">Welche Regel kommt zuerst?</div></div>`;
    $(`.order`, root).onclick = e => {
      const b = e.target.closest(`button`); if (!b || b.classList.contains(`placed`)) return;
      if (+b.dataset.i === placed) {
        placed++; b.classList.add(`placed`); b.textContent = `${placed}. ${RULES[+b.dataset.i]}`;
        if (placed === 5) {
          addXP(err ? 5 : 10, `Sicherheitsregeln`);
          $(`#rO`, root).innerHTML = `<b>${err ? `Geschafft mit ${err} Fehler${err > 1 ? `n` : ``}.` : `Perfekt – fehlerfrei!`}</b> Wieder einschalten: in umgekehrter Reihenfolge. <button class="btn ghost" id="rA" style="margin-top:10px">Nochmal mischen</button>`;
          $(`#rA`, root).onclick = start;
        } else $(`#rO`, root).textContent = `Richtig. Und Regel ${placed + 1}?`;
      } else {
        err++; b.classList.remove(`shake`); void b.offsetWidth; b.classList.add(`shake`);
        $(`#rO`, root).textContent = `Nicht an Position ${placed + 1}. Versuch es nochmal.`;
      }
    };
  }
  start();
}

/* ---------- Ansichten ---------- */
const view = $(`#view`);
const modPage = {};
function moduleCard(m) {
  const seen = m.pages.filter((_, i) => S.seen[m.id + `:` + i]).length;
  const pct = (seen + (S.done[m.id] ? 1 : 0)) / (m.pages.length + 1) * 100;
  const best = S.quiz[m.id];
  return `<a class="card${S.done[m.id] ? ` done` : ``}" href="#m-${m.id}"><div class="row"><div class="ic">${icon(m.ic)}</div><h3>${m.t}</h3></div><p>${m.s}</p><div class="bar"><i style="width:${pct}%"></i></div><div class="meta"><span>${m.pages.length} Lektionen · ${m.quiz.length} Fragen</span>${S.done[m.id] ? `<b>Bestanden</b>` : best != null ? `<span>Quiz ${best}/${m.quiz.length}</span>` : ``}</div></a>`;
}
function viewStart() {
  const r = rankOf(S.xp), done = MODULES.filter(m => S.done[m.id]).length;
  const next = MODULES.find(m => !S.done[m.id]) || MODULES[0];
  const extras = [[`labor`, `meter`, `Labor`, `Schaltungen live: Reihe, Parallel, Wechsel- und Kreuzschaltung, Ohm-Rechner, Leitungs-Check.`], [`training`, `bolt`, `Training`, `Rechentrainer, Farbcode, 60-Sekunden-Blitzrunde und das Regel-Puzzle.`], [`pruefung`, `shield`, `Prüfung`, `20 zufällige Fragen aus allen Modulen. Bestanden ab 70 %.`], [`formeln`, `ohm`, `Formeln`, `Die wichtigsten Formeln und Werte auf einen Blick.`]];
  view.innerHTML = `<section class="hero band"><div class="wrap"><div>
<h1>Voltwerk</h1>
<p class="lead">Elektrik-Grundlagen auffrischen – von „Was ist Strom?“ über Reihen- und Parallelschaltung bis zu Absicherung, FI und Lichtschaltungen. ${MODULES.length} Module, Labor, Rechentrainer und Prüfung.</p>
<div class="rankcard"><div class="r1"><span class="rn">${r.name}</span><span>${S.xp} XP</span></div><div class="bar"><i style="width:${r.pct}%"></i></div><span class="small mute">${r.next ? `Noch ${r.need} XP bis ${r.next}` : `Höchster Rang erreicht`} · ${done} von ${MODULES.length} Modulen bestanden</span></div>
<div class="row"><a class="btn" href="#m-${next.id}">${done ? `Weiter` : `Loslegen`}: ${next.t}</a><a class="btn ghost" href="#training">Zum Training</a></div>
</div><div id="heroLab"></div></div></section>
<section class="band"><div class="wrap"><div class="sechead"><div><h2>Lernpfad</h2><p>Jedes Modul: kurze Lektionen, dann ein Quiz. Ab 70 % gilt es als bestanden.</p></div></div>
<div class="grid">${MODULES.map(moduleCard).join(``)}</div></div></section>
<section class="band" style="background:var(--p1)"><div class="wrap"><div class="sechead"><div><h2>Üben, ausprobieren, prüfen</h2><p>Für zwischendurch – Punkte sammeln und aufsteigen vom Stift zur Elektro-Legende.</p></div></div>
<div class="grid">${extras.map(([h, ic, t, s]) => `<a class="card" href="#${h}" style="background:var(--bg)"><div class="row"><div class="ic">${icon(ic)}</div><h3>${t}</h3></div><p>${s}</p></a>`).join(``)}</div></div></section>`;
  circuitLab($(`#heroLab`), `h`);
}
function viewModule(id) {
  const m = MODULES.find(x => x.id === id), idx = MODULES.indexOf(m);
  let p = modPage[id] || 0;
  view.innerHTML = `<section class="mhead band"><div class="wrap"><div class="ic">${icon(m.ic)}</div><div><a class="crumb" href="#start">← Lernpfad · Modul ${idx + 1} von ${MODULES.length}</a><h1>${m.t}</h1><p class="mute" style="margin:0">${m.s}</p></div></div></section>
<div class="wrap mgrid"><nav class="toc" id="toc" aria-label="Lektionen"></nav><article class="lesson" id="lz"></article></div>`;
  const toc = $(`#toc`), lz = $(`#lz`);
  function drawToc() {
    toc.innerHTML = m.pages.map((pg, i) => `<button data-p="${i}" class="${i === p ? `on` : ``} ${S.seen[id + `:` + i] ? `seen` : ``}"><span class="dot"></span>${pg.h}</button>`).join(``) + `<button data-p="${m.pages.length}" class="${p === m.pages.length ? `on` : ``} ${S.done[id] ? `seen` : ``}"><span class="dot"></span>Quiz</button>`;
  }
  function show(i, user) {
    p = i; modPage[id] = i; drawToc();
    if (i < m.pages.length) {
      const pg = m.pages[i], k = id + `:` + i;
      lz.innerHTML = `<h2>${pg.h}</h2>${pg.b}<div class="pager">${i > 0 ? `<button class="btn ghost" data-go="${i - 1}">← Zurück</button>` : `<span></span>`}<button class="btn" data-go="${i + 1}">${i === m.pages.length - 1 ? `Zum Quiz →` : `Weiter →`}</button></div>`;
      if (!S.seen[k]) { S.seen[k] = 1; addXP(5, `Lektion`); drawToc(); }
    } else {
      lz.innerHTML = `<h2>Quiz: ${m.t}</h2><div id="qz"></div>`;
      runQuiz($(`#qz`), shuffle(m.quiz).map(q => toQ(q)), (score, n) => {
        const best = S.quiz[id] || 0;
        if (score > best) { S.quiz[id] = score; addXP((score - best) * 5, `Quiz`); }
        if (score / n >= 0.7 && !S.done[id]) { S.done[id] = 1; addXP(20, `Modul bestanden`); }
        save(); drawToc();
      }, { next: MODULES[idx + 1], reroll: () => shuffle(m.quiz).map(q => toQ(q)) });
    }
    if (user) { const top = lz.getBoundingClientRect().top + scrollY - $(`.top`).offsetHeight - 16; if (scrollY > top) scrollTo(0, top); }
  }
  toc.onclick = e => { const b = e.target.closest(`button`); if (b) show(+b.dataset.p, true); };
  lz.onclick = e => { const b = e.target.closest(`[data-go]`); if (b) show(+b.dataset.go, true); };
  show(p);
}
function viewLabor() {
  view.innerHTML = `<section class="band mhead"><div class="wrap"><div class="ic">${icon(`meter`)}</div><div><h1>Labor</h1><p class="mute" style="margin:0">Ausprobieren statt auswendig lernen: Regler ziehen, Lampen herausdrehen, Schalter umlegen.</p></div></div></section>
<div class="wrap band"><div id="lab1"></div><div class="tools" style="margin-top:18px"><div id="lab2"></div><div id="lab3"></div><div id="lab4"></div></div></div>`;
  circuitLab($(`#lab1`), `l`); switchLab($(`#lab2`)); ohmCalc($(`#lab3`)); dropCalc($(`#lab4`));
}
function viewTraining() {
  view.innerHTML = `<section class="band mhead"><div class="wrap"><div class="ic">${icon(`bolt`)}</div><div><h1>Training</h1><p class="mute" style="margin:0">Rechnen, erkennen, schnell entscheiden. Jede richtige Antwort bringt XP.</p></div></div></section>
<div class="wrap band"><div class="tools"><div id="tr1"></div><div id="tr2"></div><div id="tr3"></div><div id="tr4"></div></div></div>`;
  trainer($(`#tr1`)); blitz($(`#tr2`)); colorTrainer($(`#tr3`)); rulesGame($(`#tr4`));
}
function viewExam() {
  const all = () => shuffle(MODULES.flatMap(m => m.quiz.map(q => toQ(q, m.t)))).slice(0, 20);
  view.innerHTML = `<section class="band mhead"><div class="wrap"><div class="ic">${icon(`shield`)}</div><div><h1>Prüfung</h1><p class="mute" style="margin:0">20 zufällige Fragen aus allen ${MODULES.length} Modulen. Bestanden ab 14 richtigen Antworten.</p></div></div></section>
<div class="wrap band"><div id="ex"><div class="result"><div class="big">${S.best.exam != null ? `${S.best.exam}/20` : `–`}</div><p style="margin:0">${S.best.exam != null ? `Dein bestes Ergebnis bisher.` : `Noch keine Prüfung abgelegt.`} Aus ${MODULES.reduce((a, m) => a + m.quiz.length, 0)} Fragen werden jedes Mal 20 neu gezogen.</p><div class="row"><button class="btn" id="exGo">Prüfung starten</button></div></div></div></div>`;
  $(`#exGo`).onclick = () => runQuiz($(`#ex`), all(), score => {
    const best = S.best.exam || 0;
    if (score > best) { S.best.exam = score; addXP((score - best) * 2, `Prüfung`); }
    save();
  }, { reroll: all, extra: `<a class="btn" href="#start">Zum Lernpfad</a>` });
}
function viewFormeln() {
  view.innerHTML = `<section class="band mhead"><div class="wrap"><div class="ic">${icon(`ohm`)}</div><div><h1>Formelsammlung</h1><p class="mute" style="margin:0">Alles Wichtige zum Nachschlagen – kompakt auf einer Seite.</p></div></div></section>
<div class="wrap band"><div class="fgrid">${FORMULAS.map(g => `<div class="panel"><h3 style="margin-bottom:6px">${g.t}</h3>${g.r.map(([f, d]) => `<div class="frow"><b>${f}</b><span>${d}</span></div>`).join(``)}</div>`).join(``)}</div></div>`;
}

function route() {
  const h = location.hash.slice(1) || `start`;
  anims = [];
  const isMod = h.startsWith(`m-`) && MODULES.some(m => m.id === h.slice(2));
  $$(`#nav a`).forEach(a => a.classList.toggle(`on`, a.dataset.v === h || (isMod && a.dataset.v === `start`)));
  if (isMod) viewModule(h.slice(2));
  else if (h === `labor`) viewLabor();
  else if (h === `training`) viewTraining();
  else if (h === `pruefung`) viewExam();
  else if (h === `formeln`) viewFormeln();
  else viewStart();
  scrollTo(0, 0);
}
addEventListener(`hashchange`, route);

let resetArm = 0;
$(`#reset`).onclick = e => {
  if (Date.now() - resetArm < 4000) { S = blank(); save(); renderXP(); route(); e.target.textContent = `Fortschritt zurücksetzen`; toast(`Fortschritt gelöscht`); resetArm = 0; return; }
  resetArm = Date.now(); e.target.textContent = `Wirklich alles löschen? Nochmal tippen`;
  setTimeout(() => { if (resetArm && Date.now() - resetArm >= 4000) e.target.textContent = `Fortschritt zurücksetzen`; }, 4100);
};

window.claude?.hot?.snapshot?.(() => S);
const boot = d => { if (d && typeof d.xp === `number`) S = Object.assign(blank(), d); renderXP(); route(); };
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? null);
}
