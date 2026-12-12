/* Voltwerk – Lerninhalte */
const FIG = {
  sine() {
    let d = ``;
    for (let i = 0; i <= 100; i++) {
      const x = 60 + i * 5, y = 110 - 85 * Math.sin(i / 100 * 2 * Math.PI);
      d += (i ? `L` : `M`) + x.toFixed(1) + ` ` + y.toFixed(1);
    }
    const r = (110 - 85 / Math.SQRT2).toFixed(1);
    return `<figure class="fig"><svg viewBox="0 0 600 240" role="img" aria-label="Sinuskurve der Netzspannung">
<line x1="60" y1="110" x2="575" y2="110" stroke="#4a4a52" stroke-width="2"/>
<line x1="60" y1="12" x2="60" y2="208" stroke="#4a4a52" stroke-width="2"/>
<line x1="60" y1="25" x2="185" y2="25" stroke="#a9a8a0" stroke-dasharray="3 5" stroke-width="2"/>
<line x1="60" y1="${r}" x2="575" y2="${r}" stroke="#f3f2ec" stroke-dasharray="8 6" stroke-width="2"/>
<path d="${d}" fill="none" stroke="#ffd400" stroke-width="4"/>
<text x="200" y="30">û ≈ 325 V</text>
<text x="330" y="${(r - 10)}">U = 230 V effektiv</text>
<text x="190" y="230">eine Periode = 20 ms (50 Hz)</text>
<text x="545" y="100">t</text>
</svg><figcaption>Die Netzspannung schwingt zwischen +325 V und −325 V. Angegeben wird der Effektivwert 230 V.</figcaption></figure>`;
  },
  phases() {
    const cols = [`#ffd400`, `#f3f2ec`, `#8d8c86`];
    let paths = ``;
    for (let p = 0; p < 3; p++) {
      let d = ``;
      for (let i = 0; i <= 100; i++) {
        const x = 40 + i * 5.3, y = 120 - 80 * Math.sin(i / 100 * 2 * Math.PI - p * 2 * Math.PI / 3);
        d += (i ? `L` : `M`) + x.toFixed(1) + ` ` + y.toFixed(1);
      }
      paths += `<path d="${d}" fill="none" stroke="${cols[p]}" stroke-width="4"/>`;
    }
    return `<figure class="fig"><svg viewBox="0 0 600 240" role="img" aria-label="Drei um 120 Grad verschobene Sinuskurven">
<line x1="40" y1="120" x2="580" y2="120" stroke="#4a4a52" stroke-width="2"/>
${paths}
<text x="160" y="28" fill="#ffd400" style="fill:#ffd400">L1</text>
<text x="335" y="28">L2</text>
<text x="510" y="28" style="fill:#8d8c86">L3</text>
<text x="40" y="232">jeweils um 120° (6,67 ms) versetzt</text>
</svg><figcaption>Drehstrom: drei Außenleiter, deren Spannungen zeitlich versetzt ihr Maximum erreichen.</figcaption></figure>`;
  },
  chain(items) {
    return `<div class="chain">${items.map(([b, s]) => `<div><b>${b}</b><span>${s}</span></div>`).join(``)}</div>`;
  },
  bars(rows, note) {
    return `<div class="bars">${rows.map(([l, v, p, from]) => `<div class="br"><div class="bl"><span>${l}</span><b>${v}</b></div><div class="bt"><i style="left:${from || 0}%;width:${p}%"></i></div></div>`).join(``)}${note ? `<div class="small mute">${note}</div>` : ``}</div>`;
  },
  tbl(head, rows) {
    return `<div class="tblw"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join(``)}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join(``)}</tr>`).join(``)}</tbody></table></div>`;
  },
  wires() {
    const w = [[`#7b4a1e`, `L1 – braun`, `Außenleiter`], [`#111;border:1px solid #555`, `L2 – schwarz`, `Außenleiter`], [`#8a8a8a`, `L3 – grau`, `Außenleiter`], [`#1f5fd6`, `N – blau`, `Neutralleiter`], [`repeating-linear-gradient(90deg,#1a9e3a 0 10px,#ffd400 10px 20px)`, `PE – grün-gelb`, `Schutzleiter`]];
    return `<div class="swatches">${w.map(([c, n, s]) => `<div class="sw"><i style="background:${c}"></i><div><b>${n}</b><br><span class="small mute">${s}</span></div></div>`).join(``)}</div>`;
  },
  zones() {
    return `<figure class="fig"><svg viewBox="0 0 600 300" role="img" aria-label="Installationszonen an einer Wand">
<rect x="20" y="20" width="560" height="260" fill="#1f1f22"/>
<rect x="380" y="98" width="80" height="182" fill="#0b0b0c" stroke="#4a4a52" stroke-width="2"/>
<g fill="rgba(255,212,0,.22)"><rect x="20" y="36" width="560" height="31"/><rect x="20" y="233" width="360" height="31"/><rect x="460" y="233" width="120" height="31"/><rect x="349" y="20" width="21" height="260"/><rect x="470" y="20" width="21" height="260"/><rect x="30" y="20" width="21" height="260"/><rect x="549" y="20" width="21" height="260"/><rect x="51" y="145" width="298" height="42"/></g>
<g stroke="#ffd400" stroke-width="2" stroke-dasharray="7 5"><line x1="20" y1="51" x2="580" y2="51"/><line x1="20" y1="249" x2="380" y2="249"/><line x1="460" y1="249" x2="580" y2="249"/><line x1="364" y1="20" x2="364" y2="280"/><line x1="476" y1="20" x2="476" y2="280"/><line x1="51" y1="176" x2="349" y2="176"/></g>
<rect x="356" y="164" width="16" height="16" rx="3" fill="#f3f2ec"/>
<rect x="190" y="241" width="16" height="16" rx="8" fill="#f3f2ec"/>
<text x="70" y="90">30 cm unter der Decke</text>
<text x="70" y="140">100 cm (Arbeitsflächen)</text>
<text x="70" y="228">30 cm über dem Boden</text>
<text x="215" y="272" style="font-size:15px">Steckdose</text>
<text x="390" y="90" style="font-size:15px">Tür</text>
<text x="236" y="210" style="font-size:15px">Schalter 105 cm →</text>
</svg><figcaption>Installationszonen nach DIN 18015-3 (gelb), Vorzugsmaße gestrichelt. Senkrecht 10–30 cm neben Türen, Fenstern und Ecken.</figcaption></figure>`;
  },
  bath() {
    return `<figure class="fig"><svg viewBox="0 0 600 290" role="img" aria-label="Schutzbereiche im Bad, Seitenansicht">
<line x1="50" y1="20" x2="50" y2="262" stroke="#4a4a52" stroke-width="6"/>
<line x1="40" y1="262" x2="590" y2="262" stroke="#4a4a52" stroke-width="6"/>
<rect x="53" y="60" width="207" height="140" fill="rgba(255,212,0,.35)"/>
<rect x="260" y="60" width="54" height="200" fill="rgba(255,212,0,.16)"/>
<rect x="53" y="200" width="207" height="60" rx="6" fill="#ffd400"/>
<line x1="260" y1="60" x2="260" y2="260" stroke="#ffd400" stroke-dasharray="6 5" stroke-width="2"/>
<line x1="314" y1="60" x2="314" y2="260" stroke="#ffd400" stroke-dasharray="6 5" stroke-width="2"/>
<line x1="40" y1="60" x2="330" y2="60" stroke="#a9a8a0" stroke-dasharray="4 4" stroke-width="2"/>
<text x="100" y="237" style="fill:#0b0b0c">Bereich 0 · Wanne</text>
<text x="100" y="130">Bereich 1</text>
<text x="264" y="50" style="font-size:15px">Bereich 2</text>
<text x="60" y="50" style="font-size:15px">2,25 m</text>
<text x="262" y="282" style="font-size:15px">60 cm</text>
<rect x="420" y="160" width="26" height="26" rx="13" fill="none" stroke="#f3f2ec" stroke-width="3"/>
<text x="380" y="215" style="font-size:16px">Steckdose erst hier</text>
</svg><figcaption>Bereiche nach DIN VDE 0100-701 (vereinfacht). Steckdosen nur außerhalb der Bereiche 0, 1 und 2.</figcaption></figure>`;
  },
  classes() {
    const s = [
      [`<svg viewBox="0 0 40 40" width="44" height="44"><circle cx="20" cy="20" r="17" fill="none" stroke="#ffd400" stroke-width="3"/><path d="M20 9v12M11 21h18M14 26h12M17 31h6" stroke="#ffd400" stroke-width="3" fill="none"/></svg>`, `Schutzklasse I`, `Schutzleiter am Metallgehäuse. Waschmaschine, Herd, Toaster.`],
      [`<svg viewBox="0 0 40 40" width="44" height="44"><rect x="4" y="4" width="32" height="32" fill="none" stroke="#ffd400" stroke-width="3"/><rect x="12" y="12" width="16" height="16" fill="none" stroke="#ffd400" stroke-width="3"/></svg>`, `Schutzklasse II`, `Doppelte oder verstärkte Isolierung, kein Schutzleiter. Föhn, Ladegerät.`],
      [`<svg viewBox="0 0 40 40" width="44" height="44"><path d="M20 3 37 20 20 37 3 20z" fill="none" stroke="#ffd400" stroke-width="3"/><text x="20" y="26" text-anchor="middle" style="fill:#ffd400;font:700 15px Barlow,Arial">III</text></svg>`, `Schutzklasse III`, `Betrieb mit Schutzkleinspannung (SELV/PELV). LED-Strips, Spielzeug.`]
    ];
    return `<div class="chain">${s.map(([i, b, t]) => `<div>${i}<b>${b}</b><span>${t}</span></div>`).join(``)}</div>`;
  }
};

const ICONS = {
  bolt: `<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>`,
  ohm: `<path d="M4 20h5v-2.5A7 7 0 1 1 15 17.5V20h5"/>`,
  reihe: `<path d="M1 12h4M10 12h4M19 12h4M5 9h5v6H5zM14 9h5v6h-5z"/>`,
  parallel: `<path d="M2 5h20M2 19h20M7 5v4m0 6v4M17 5v4m0 6v4M5 9h4v6H5zM15 9h4v6h-4z"/>`,
  sine: `<path d="M2 12c2.5-9 6.5-9 10 0s7.5 9 10 0"/>`,
  house: `<path d="M3 11 12 4l9 7M5 10v10h14V10M13 11l-3 4h4l-3 4"/>`,
  cable: `<path d="M3 6c5 0 5 4 9 4s4-4 9-4M3 12c5 0 5 4 9 4s4-4 9-4M3 18c5 0 5 3 9 3"/>`,
  fuse: `<path d="M2 12h3M19 12h3M5 8h14v8H5zM5 12h14"/>`,
  fi: `<path d="M5 2h14v20H5zM9 6h6v5H9zM12 14v4M9 18h6"/>`,
  shield: `<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6zM9 12l2 2 4-4"/>`,
  heart: `<path d="M12 20s-7-4.5-9-9a4.5 4.5 0 0 1 9-3 4.5 4.5 0 0 1 9 3c-2 4.5-9 9-9 9zM6 12h3l1.5-3 2 5 1.5-2h4"/>`,
  lock: `<path d="M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4M12 15v2"/>`,
  switch: `<path d="M2 16h5M17 16h5M7 16l9-7"/><circle cx="7" cy="16" r="1.5"/><circle cx="17" cy="16" r="1.5"/>`,
  meter: `<path d="M4 3h16v18H4zM7 11a6 6 0 0 1 10 0M12 15l3-5M8 18h8"/>`,
  chip: `<path d="M2 12h6M16 12h6M8 6v12l8-6zM16 6v12"/>`
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k] || ICONS.bolt}</svg>`;

const MODULES = [
{ id: `strom`, ic: `bolt`, t: `Was ist Strom?`, s: `Ladung, Spannung, Stromkreis und die Wirkungen des Stroms.`,
pages: [
{ h: `Ladung in Bewegung`, b: `
<p>Alles besteht aus Atomen. Im Kern sitzen positiv geladene <strong>Protonen</strong>, außen herum negativ geladene <strong>Elektronen</strong>. In Metallen wie Kupfer sind einige Elektronen nur lose gebunden und können sich frei zwischen den Atomen bewegen – man spricht vom „Elektronengas“.</p>
<p>Ohne Antrieb wuseln diese freien Elektronen chaotisch durcheinander. Erst wenn eine <strong>Spannung</strong> anliegt, bewegen sie sich gerichtet. Genau das ist elektrischer Strom:</p>
<div class="merke"><b class="t">Merke</b>Elektrischer Strom ist die gerichtete Bewegung von Ladungsträgern.</div>
<p>Die Stromstärke <strong>I</strong> gibt an, wie viel Ladung pro Sekunde durch den Leiterquerschnitt fließt. Einheit: Ampere (A). 1 A bedeutet rund 6,24 Trillionen Elektronen pro Sekunde.</p>
<div class="tip"><b class="t">Wusstest du?</b>Die Elektronen selbst kriechen in einer Kupferleitung nur mit Bruchteilen eines Millimeters pro Sekunde. Das elektrische Feld, das sie anschiebt, breitet sich dagegen fast mit Lichtgeschwindigkeit aus. Darum leuchtet die Lampe sofort.</div>` },
{ h: `Spannung, Strom, Widerstand`, b: `
<p>Am einfachsten versteht man die drei Grundgrößen mit einem Wasserkreislauf:</p>
${FIG.chain([[`Spannung U`, `wie der Druckunterschied, der das Wasser antreibt`], [`Strom I`, `wie die Wassermenge, die pro Sekunde fließt`], [`Widerstand R`, `wie eine Engstelle im Rohr, die bremst`]])}
<p>Spannung ist also die „Ursache“, Strom die „Wirkung“ und der Widerstand bestimmt, wie viel Strom bei gegebener Spannung fließt.</p>
${FIG.tbl([`Größe`, `Zeichen`, `Einheit`], [[`Spannung`, `U`, `Volt (V)`], [`Stromstärke`, `I`, `Ampere (A)`], [`Widerstand`, `R`, `Ohm (Ω)`], [`Leistung`, `P`, `Watt (W)`], [`Arbeit / Energie`, `W`, `Wattstunde (Wh), Joule (J)`], [`Ladung`, `Q`, `Coulomb (C) = As`], [`Frequenz`, `f`, `Hertz (Hz)`]])}
<div class="merke"><b class="t">Merke</b>Spannung kann ohne Strom existieren (Steckdose ohne Gerät). Strom fließt aber nie ohne Spannung.</div>` },
{ h: `Der Stromkreis`, b: `
<p>Damit Strom fließt, braucht es einen <strong>geschlossenen Stromkreis</strong>:</p>
${FIG.chain([[`Quelle`, `Batterie, Netz, Generator`], [`Hinleiter`, `z. B. Außenleiter L`], [`Verbraucher`, `Lampe, Motor, Heizung`], [`Rückleiter`, `z. B. Neutralleiter N`]])}
<p>Ein <strong>Schalter</strong> öffnet oder schließt den Kreis. Ist er offen, liegt zwar Spannung an, aber es fließt kein Strom (<strong>Leerlauf</strong>).</p>
<p>Werden Hin- und Rückleiter ohne Verbraucher direkt verbunden, entsteht ein <strong>Kurzschluss</strong>: Der Widerstand ist fast null, der Strom steigt extrem an. Ohne Sicherung wird die Leitung glühend heiß.</p>
<div class="tip"><b class="t">Stromrichtung</b>Die <strong>technische Stromrichtung</strong> ist außerhalb der Quelle von Plus nach Minus festgelegt. Die Elektronen fließen tatsächlich umgekehrt, von Minus nach Plus. Das ist historisch so gewachsen, in Schaltplänen gilt die technische Richtung.</div>` },
{ h: `Leiter, Halbleiter, Isolatoren`, b: `
<ul><li><strong>Leiter</strong> haben viele freie Ladungsträger: Silber, Kupfer, Gold, Aluminium. In der Installation ist Kupfer Standard.</li>
<li><strong>Halbleiter</strong> leiten je nach Bedingungen: Silizium, Germanium. Basis für Dioden, Transistoren, LEDs, Solarzellen.</li>
<li><strong>Isolatoren</strong> leiten praktisch nicht: PVC, Gummi, Porzellan, Glas, trockene Luft.</li></ul>
<div class="warn"><b class="t">Achtung Wasser</b>Reines Wasser leitet schlecht. Leitungswasser, Schweiß und Pfützen enthalten aber gelöste Salze und leiten gut. Deshalb gelten im Bad und im Außenbereich strengere Regeln.</div>
<p>Der Widerstand einer Leitung hängt von Material, Länge und Querschnitt ab:</p>
<div class="formula">R = ρ · l / A</div>
<p>ρ (rho) ist der spezifische Widerstand, für Kupfer 0,0178 Ω·mm²/m. Länger heißt mehr Widerstand, dicker heißt weniger. Oft wird mit der Leitfähigkeit κ (kappa) gerechnet: Kupfer 56, Aluminium 35 m/(Ω·mm²). Dann gilt R = l / (κ · A).</p>` },
{ h: `Wirkungen des Stroms`, b: `
${FIG.chain([[`Wärme`, `Herd, Wasserkocher – und jede überlastete Leitung`], [`Licht`, `LED, früher Glühdraht`], [`Magnetismus`, `Motor, Relais, Schütz, Klingel`], [`Chemie`, `Akku laden, Galvanik, Elektrolyse`], [`Physiologisch`, `Wirkung auf Mensch und Tier`]])}
<p>Die Wärmewirkung tritt <strong>immer</strong> auf, auch wenn sie nicht gewollt ist. Deshalb dürfen Leitungen nur so hoch belastet werden, wie ihr Querschnitt es zulässt.</p>
<h3>Gleichstrom und Wechselstrom</h3>
<p><strong>Gleichstrom (DC)</strong> fließt immer in dieselbe Richtung: Batterie, Akku, Solarmodul, USB. <strong>Wechselstrom (AC)</strong> ändert ständig Richtung und Größe: das ist unser Stromnetz mit 230 V und 50 Hz.</p>` }
],
quiz: [
[`Was ist elektrischer Strom?`, [`Die gerichtete Bewegung von Ladungsträgern`, `Der Druck zwischen zwei Punkten`, `Die Wärme in einer Leitung`, `Der Widerstand eines Leiters`], `Strom ist bewegte Ladung. Der „Druck“ wäre die Spannung.`],
[`In welcher Einheit wird die Stromstärke angegeben?`, [`Ampere`, `Volt`, `Ohm`, `Watt`], `Stromstärke I in Ampere (A). Volt ist Spannung, Ohm Widerstand, Watt Leistung.`],
[`In der Wasser-Analogie entspricht die Spannung …`, [`dem Druckunterschied`, `der Wassermenge pro Sekunde`, `dem Rohrdurchmesser`, `der Wassertemperatur`], `Die Spannung „drückt“ die Ladungen durch den Kreis.`],
[`Wie ist die technische Stromrichtung festgelegt?`, [`Von Plus nach Minus (außerhalb der Quelle)`, `Von Minus nach Plus`, `Sie wechselt bei Gleichstrom ständig`, `Es gibt keine Festlegung`], `Technisch: + nach −. Die Elektronen fließen tatsächlich andersherum.`],
[`Was passiert bei einem Kurzschluss?`, [`Der Strom steigt stark an, weil kaum Widerstand im Kreis ist`, `Der Strom wird null`, `Die Spannung verdoppelt sich`, `Nichts, solange der Schalter aus ist`], `Ohne Verbraucher ist R fast null, also wird I = U/R riesig.`],
[`Welches Material ist ein Isolator?`, [`PVC`, `Kupfer`, `Aluminium`, `Leitungswasser`], `PVC ist der Standard-Isolierstoff für Leitungen. Leitungswasser leitet durch gelöste Salze.`],
[`Der Widerstand einer Leitung wird größer, wenn …`, [`sie länger wird`, `ihr Querschnitt größer wird`, `man Silber statt Kupfer nimmt`, `die Spannung steigt`], `R = ρ·l/A: Länge rauf → Widerstand rauf. Die Spannung ändert R nicht.`],
[`Welche Stromwirkung nutzt ein Elektromotor?`, [`Die magnetische Wirkung`, `Die chemische Wirkung`, `Die Lichtwirkung`, `Die physiologische Wirkung`], `Stromdurchflossene Spulen erzeugen Magnetfelder, die den Rotor drehen.`]
]},

{ id: `ohm`, ic: `ohm`, t: `Ohmsches Gesetz & Leistung`, s: `U = R · I, Watt, Kilowattstunden und Wirkungsgrad.`,
pages: [
{ h: `Das Ohmsche Gesetz`, b: `
<p>Die wichtigste Formel der Elektrotechnik verbindet Spannung, Strom und Widerstand:</p>
<div class="formula">U = R · I</div>
${FIG.chain([[`U = R · I`, `Spannung gesucht`], [`I = U / R`, `Strom gesucht`], [`R = U / I`, `Widerstand gesucht`]])}
<p>Bei konstantem Widerstand gilt: doppelte Spannung, doppelter Strom. Der Zusammenhang ist linear.</p>
<div class="tip"><b class="t">Beispiel</b>Ein Heizwiderstand mit 46 Ω liegt an 230 V. Es fließt I = 230 V / 46 Ω = <strong>5 A</strong>.</div>
<div class="tip"><b class="t">Eselsbrücke</b>Das „URI“-Dreieck: U steht oben, R und I unten. Halte die gesuchte Größe zu, der Rest zeigt die Formel.</div>
<p>Das Gesetz gilt streng für ohmsche Widerstände. Glühlampen (kalt kleinerer Widerstand), Dioden und LEDs verhalten sich nicht linear.</p>
<p>Ausprobieren kannst du das im <a href="#labor">Labor</a> mit dem Ohm-Rechner.</p>` },
{ h: `Elektrische Leistung`, b: `
<p>Leistung ist die pro Zeit umgesetzte Energie. Einheit: Watt (W).</p>
<div class="formula">P = U · I</div>
<p>Mit dem Ohmschen Gesetz eingesetzt ergeben sich zwei weitere Formen:</p>
${FIG.chain([[`P = I² · R`, `wenn Strom und Widerstand bekannt sind`], [`P = U² / R`, `wenn Spannung und Widerstand bekannt sind`]])}
<div class="tip"><b class="t">Beispiel</b>Ein Wasserkocher mit 2000 W an 230 V zieht I = 2000 W / 230 V ≈ <strong>8,7 A</strong>.</div>
<p>Typische Leistungen im Haushalt (ungefähre Werte):</p>
${FIG.bars([[`LED-Lampe`, `ca. 8 W`, 0.5], [`Laptop`, `ca. 60 W`, 1], [`Staubsauger`, `ca. 800 W`, 4], [`Wasserkocher`, `ca. 2000 W`, 9], [`Wallbox`, `11 kW`, 46], [`Elektroherd (alle Platten)`, `ca. 10 kW`, 42], [`Durchlauferhitzer`, `18–24 kW`, 100]])}` },
{ h: `Arbeit & Stromkosten`, b: `
<p>Die elektrische Arbeit (Energie) ist Leistung mal Zeit:</p>
<div class="formula">W = P · t</div>
<p>Abgerechnet wird in Kilowattstunden: <strong>1 kWh</strong> = 1000 W eine Stunde lang.</p>
<div class="tip"><b class="t">Beispiel Wasserkocher</b>2000 W, täglich 5 Minuten, ein Jahr lang:<br>W = 2 kW · (5/60) h · 365 ≈ 60,8 kWh<br>Bei 0,35 €/kWh (Beispielpreis) sind das rund <strong>21,30 €</strong> im Jahr.</div>
<div class="tip"><b class="t">Beispiel Stand-by</b>Ein Gerät, das dauerhaft 5 W zieht: 5 W · 8760 h = 43,8 kWh, also etwa <strong>15 €</strong> pro Jahr – für nichts.</div>
<div class="merke"><b class="t">Merke</b>Watt ist die Leistung (wie viel gerade), Kilowattstunde ist die Energie (wie viel insgesamt).</div>` },
{ h: `Wirkungsgrad`, b: `
<p>Kein Gerät wandelt die aufgenommene Energie vollständig in die gewünschte Form um. Der Rest wird meist zu Wärme.</p>
<div class="formula">η = P<sub>ab</sub> / P<sub>zu</sub></div>
<p>Der Wirkungsgrad η (eta) ist immer kleiner als 1 bzw. 100 %.</p>
<div class="tip"><b class="t">Beispiel Motor</b>Ein Motor nimmt 1,8 kW auf und gibt 1,5 kW mechanisch ab: η = 1,5 / 1,8 ≈ <strong>83 %</strong>. Die restlichen 300 W werden zu Wärme.</div>
<p>Hintereinander geschaltete Wirkungsgrade werden multipliziert: Motor 90 % und Getriebe 80 % ergeben 0,9 · 0,8 = 72 %.</p>
<p>Eine klassische Glühlampe setzt nur wenige Prozent in Licht um, eine LED ein Vielfaches davon.</p>` }
],
quiz: [
[`An 230 V hängt ein Widerstand mit 23 Ω. Welcher Strom fließt?`, [`10 A`, `0,1 A`, `5290 A`, `253 A`], `I = U/R = 230 V / 23 Ω = 10 A.`],
[`Welche Formel beschreibt die elektrische Leistung?`, [`P = U · I`, `P = U / I`, `P = R / I`, `P = U + I`], `Leistung = Spannung mal Strom.`],
[`Ein Wasserkocher mit 2300 W an 230 V zieht etwa …`, [`10 A`, `1 A`, `23 A`, `0,1 A`], `I = P/U = 2300 W / 230 V = 10 A.`],
[`1 kWh entspricht …`, [`1000 W eine Stunde lang`, `1000 W eine Minute lang`, `100 W eine Stunde lang`, `1 W eine Stunde lang`], `Kilo = 1000. 1000 W · 1 h = 1 kWh.`],
[`Die Spannung an einem Widerstand verdoppelt sich. Was passiert mit dem Strom?`, [`Er verdoppelt sich`, `Er halbiert sich`, `Er bleibt gleich`, `Er vervierfacht sich`], `I = U/R – linear, also doppelt.`],
[`Die Spannung verdoppelt sich. Was passiert mit der Leistung am gleichen Widerstand?`, [`Sie vervierfacht sich`, `Sie verdoppelt sich`, `Sie bleibt gleich`, `Sie halbiert sich`], `P = U²/R: (2U)² = 4U².`],
[`Ein 100-W-Gerät läuft 10 Stunden. Wie viel Energie braucht es?`, [`1 kWh`, `10 kWh`, `0,1 kWh`, `1000 kWh`], `100 W · 10 h = 1000 Wh = 1 kWh.`],
[`Ein Gerät nimmt 1000 W auf und hat 80 % Wirkungsgrad. Wie viel gibt es ab?`, [`800 W`, `1250 W`, `200 W`, `1000 W`], `P_ab = η · P_zu = 0,8 · 1000 W.`]
]},

{ id: `reihe`, ic: `reihe`, t: `Reihenschaltung`, s: `Ein Stromweg, gleicher Strom, Spannung teilt sich auf.`,
pages: [
{ h: `Das Prinzip`, b: `
<p>Bei der Reihenschaltung (Serienschaltung) liegen alle Bauteile <strong>hintereinander</strong>. Es gibt nur einen einzigen Stromweg.</p>
<div class="merke"><b class="t">Merke</b>In der Reihenschaltung fließt durch alle Bauteile derselbe Strom.</div>
<p>Wird der Kreis an einer Stelle unterbrochen, ist der ganze Kreis stromlos. Klassisches Beispiel: alte Lichterketten – eine kaputte Birne und alles ist dunkel.</p>
<p>Probier es aus: Im <a href="#labor">Labor</a> kannst du eine Lampe herausdrehen.</p>` },
{ h: `Die Regeln`, b: `
${FIG.chain([[`I = I₁ = I₂ = I₃`, `Strom überall gleich`], [`U = U₁ + U₂ + U₃`, `Teilspannungen addieren sich`], [`R = R₁ + R₂ + R₃`, `Widerstände addieren sich`]])}
<p>Der Gesamtwiderstand ist immer <strong>größer</strong> als der größte Einzelwiderstand.</p>
<div class="tip"><b class="t">Beispiel</b>12 V, R₁ = 2 Ω, R₂ = 4 Ω.<br>R = 6 Ω → I = 12 V / 6 Ω = 2 A<br>U₁ = 2 A · 2 Ω = 4 V, U₂ = 2 A · 4 Ω = 8 V. Zusammen 12 V. ✔</div>
<p>Dass die Teilspannungen zusammen die Quellenspannung ergeben, ist die <strong>Maschenregel</strong> (2. Kirchhoffsches Gesetz).</p>` },
{ h: `Der Spannungsteiler`, b: `
<p>Die Spannung teilt sich im Verhältnis der Widerstände auf:</p>
<div class="formula">U₁ / U₂ = R₁ / R₂</div>
<p>Am größeren Widerstand fällt die größere Spannung ab. Für die Teilspannung an R₂ gilt:</p>
<div class="formula">U₂ = U · R₂ / (R₁ + R₂)</div>
<p>Anwendungen: Potentiometer (Lautstärkeregler), Sensorschaltungen mit NTC oder Fotowiderstand, Pegelanpassung in der Elektronik.</p>
<div class="warn"><b class="t">Belasteter Spannungsteiler</b>Hängt an U₂ ein Verbraucher, liegt der parallel zu R₂. Der wirksame Widerstand sinkt, die Spannung U₂ bricht ein. Die einfache Formel gilt nur unbelastet.</div>` },
{ h: `Reihenschaltung in der Praxis`, b: `
<ul><li><strong>Schalter und Sicherung</strong> liegen immer in Reihe mit dem Verbraucher – sonst könnten sie nichts unterbrechen.</li>
<li><strong>Leitungswiderstand</strong>: Hin- und Rückleiter liegen in Reihe mit dem Gerät. An ihnen fällt Spannung ab (Spannungsfall).</li>
<li><strong>Vorwiderstand</strong>: Eine LED braucht einen Widerstand in Reihe, der den Strom begrenzt.</li>
<li><strong>Batterien in Reihe</strong>: Spannungen addieren sich. Zwei 1,5-V-Zellen ergeben 3 V.</li></ul>
<div class="tip"><b class="t">Denksportaufgabe</b>Eine 25-W- und eine 100-W-Lampe (beide für 230 V) in Reihe an 230 V: Welche leuchtet heller?<br>Die <strong>25-W-Lampe</strong>! Sie hat den größeren Widerstand (R = U²/P), bekommt die größere Teilspannung und setzt bei gleichem Strom mehr Leistung um.</div>` }
],
quiz: [
[`Was gilt in der Reihenschaltung?`, [`Der Strom ist überall gleich`, `Die Spannung ist überall gleich`, `Der Gesamtwiderstand ist kleiner als der kleinste`, `Jeder Verbraucher hat einen eigenen Stromweg`], `Es gibt nur einen Stromweg, also überall derselbe Strom.`],
[`R₁ = 10 Ω, R₂ = 20 Ω, R₃ = 30 Ω in Reihe. Gesamtwiderstand?`, [`60 Ω`, `5,45 Ω`, `20 Ω`, `6000 Ω`], `In Reihe einfach addieren: 10 + 20 + 30 = 60 Ω.`],
[`Zwei gleich große Widerstände in Reihe an 12 V. Spannung an jedem?`, [`6 V`, `12 V`, `24 V`, `3 V`], `Gleiche Widerstände, gleiche Teilspannungen: 12 V / 2.`],
[`In einer Reihenschaltung wird ein Verbraucher unterbrochen. Was passiert?`, [`Alle Verbraucher sind stromlos`, `Nur dieser geht aus`, `Die anderen leuchten heller`, `Die Spannung steigt auf das Doppelte`], `Der einzige Stromweg ist unterbrochen.`],
[`An welchem Widerstand fällt in Reihe die größere Spannung ab?`, [`Am größeren Widerstand`, `Am kleineren Widerstand`, `An beiden gleich`, `Das hängt nur von der Quelle ab`], `U = R · I bei gleichem I: größeres R, größere Spannung.`],
[`Drei 1,5-V-Batterien in Reihe ergeben …`, [`4,5 V`, `1,5 V`, `0,5 V`, `3 V`], `In Reihe addieren sich die Spannungen.`],
[`Eine 25-W- und eine 100-W-Lampe (230 V) liegen in Reihe an 230 V. Welche leuchtet heller?`, [`Die 25-W-Lampe`, `Die 100-W-Lampe`, `Beide gleich`, `Keine von beiden`], `Die 25-W-Lampe hat den größeren Widerstand, bekommt mehr Spannung und setzt mehr Leistung um.`]
]},

{ id: `parallel`, ic: `parallel`, t: `Parallelschaltung`, s: `Gleiche Spannung, Ströme addieren sich, Kirchhoff und gemischte Schaltungen.`,
pages: [
{ h: `Das Prinzip`, b: `
<p>Bei der Parallelschaltung liegen alle Verbraucher an <strong>denselben zwei Punkten</strong>. Es gibt mehrere Stromwege (Zweige).</p>
<div class="merke"><b class="t">Merke</b>In der Parallelschaltung liegt an allen Verbrauchern dieselbe Spannung.</div>
<p>Genau so funktioniert die Hausinstallation: Jede Steckdose, jede Lampe hängt parallel am Netz. Jedes Gerät bekommt 230 V und kann unabhängig von den anderen ein- und ausgeschaltet werden.</p>` },
{ h: `Die Regeln`, b: `
${FIG.chain([[`U = U₁ = U₂ = U₃`, `Spannung überall gleich`], [`I = I₁ + I₂ + I₃`, `Zweigströme addieren sich`], [`1/R = 1/R₁ + 1/R₂ + …`, `Kehrwerte addieren sich`]])}
<p>Der Gesamtwiderstand ist immer <strong>kleiner</strong> als der kleinste Einzelwiderstand. Jeder zusätzliche Zweig ist ein zusätzlicher Weg für den Strom.</p>
<p>Praktische Abkürzungen:</p>
${FIG.chain([[`R = R₁·R₂ / (R₁+R₂)`, `für genau zwei Widerstände`], [`R = R₁ / n`, `für n gleiche Widerstände`]])}
<div class="tip"><b class="t">Beispiel</b>6 Ω parallel zu 3 Ω: R = 18 / 9 = <strong>2 Ω</strong>. An 12 V: I₁ = 2 A, I₂ = 4 A, zusammen 6 A = 12 V / 2 Ω. ✔</div>
<p>Den Kehrwert des Widerstands nennt man Leitwert G = 1/R (Einheit Siemens). In der Parallelschaltung addieren sich die Leitwerte.</p>` },
{ h: `Warum fliegt die Sicherung?`, b: `
<p>Jedes zusätzliche Gerät an einem Stromkreis ist ein weiterer Parallelzweig: Der Gesamtwiderstand sinkt, der Gesamtstrom steigt.</p>
<div class="tip"><b class="t">Beispiel Küche</b>An einer Steckdosenleiste: Wasserkocher 2000 W + Toaster 900 W + Kaffeemaschine 1000 W = 3900 W.<br>I = 3900 W / 230 V ≈ <strong>17 A</strong> – mehr als 16 A. Der Leitungsschutzschalter B16 löst nach einiger Zeit aus.</div>
<div class="warn"><b class="t">Finger weg</b>Mehrfachsteckdosen nicht hintereinander stecken („Kaskade“). Die Zuleitung der ersten Leiste muss den Strom aller Geräte tragen.</div>` },
{ h: `Kirchhoff & gemischte Schaltungen`, b: `
<p><strong>Knotenregel</strong> (1. Kirchhoffsches Gesetz): Die Summe der zufließenden Ströme ist gleich der Summe der abfließenden Ströme. Es geht nichts verloren.</p>
<p><strong>Maschenregel</strong> (2. Kirchhoffsches Gesetz): In jedem geschlossenen Umlauf ist die Summe aller Spannungen null. Die Teilspannungen ergeben zusammen die Quellenspannung.</p>
<h3>Gemischte Schaltung lösen</h3>
<ol><li>Reine Reihen- oder Parallelgruppen suchen.</li><li>Von innen nach außen zu Ersatzwiderständen zusammenfassen.</li><li>Gesamtstrom berechnen, dann rückwärts Teilspannungen und Teilströme.</li></ol>
<div class="tip"><b class="t">Beispiel</b>R₁ = 10 Ω in Reihe mit (R₂ = 20 Ω ∥ R₃ = 20 Ω), an 24 V.<br>R₂ ∥ R₃ = 10 Ω → R = 20 Ω → I = 1,2 A<br>U₁ = 12 V, an der Parallelgruppe 12 V, je Zweig 0,6 A.</div>` }
],
quiz: [
[`Was gilt in der Parallelschaltung?`, [`An allen Verbrauchern liegt dieselbe Spannung`, `Der Strom ist überall gleich`, `Der Gesamtwiderstand ist die Summe`, `Fällt einer aus, sind alle aus`], `Alle Zweige hängen an denselben zwei Punkten.`],
[`Zwei Widerstände mit je 100 Ω parallel. Gesamtwiderstand?`, [`50 Ω`, `200 Ω`, `100 Ω`, `10 Ω`], `n gleiche Widerstände: R/n = 100 Ω / 2.`],
[`6 Ω parallel zu 3 Ω ergibt …`, [`2 Ω`, `9 Ω`, `4,5 Ω`, `18 Ω`], `R = 6·3 / (6+3) = 18/9 = 2 Ω.`],
[`Drei Zweige führen 2 A, 3 A und 5 A. Gesamtstrom?`, [`10 A`, `5 A`, `3,33 A`, `30 A`], `Knotenregel: Zweigströme addieren sich.`],
[`Was passiert, wenn man weitere Verbraucher parallel schaltet?`, [`Der Gesamtwiderstand sinkt`, `Der Gesamtwiderstand steigt`, `Der Gesamtstrom sinkt`, `Die Spannung verdoppelt sich`], `Mehr Wege für den Strom → kleinerer Gesamtwiderstand, größerer Gesamtstrom.`],
[`Wie sind Steckdosen im Haus geschaltet?`, [`Parallel`, `In Reihe`, `Abwechselnd in Reihe und parallel`, `Jede an einer eigenen Phase in Reihe`], `Jedes Gerät soll 230 V bekommen und unabhängig sein.`],
[`Was sagt die Knotenregel?`, [`Zufließende Ströme = abfließende Ströme`, `Die Spannungen im Umlauf ergeben null`, `Widerstände im Knoten addieren sich`, `Im Knoten verdoppelt sich der Strom`], `Ladung geht nicht verloren. Die Spannungsaussage ist die Maschenregel.`],
[`2000 W und 1500 W an einer 230-V-Steckdosenleiste. Gesamtstrom etwa?`, [`15,2 A`, `3,5 A`, `8,7 A`, `23 A`], `3500 W / 230 V ≈ 15,2 A – knapp unter 16 A.`]
]},

{ id: `wechsel`, ic: `sine`, t: `Wechselstrom & Drehstrom`, s: `50 Hz, 230/400 V, drei Phasen, Stern und Dreieck.`,
pages: [
{ h: `Gleich- und Wechselstrom`, b: `
<p><strong>Gleichstrom (DC)</strong> fließt konstant in eine Richtung. Quellen: Batterien, Akkus, Solarmodule, Netzteile.</p>
<p><strong>Wechselstrom (AC)</strong> ändert periodisch Richtung und Stärke, im Netz sinusförmig. In Europa mit <strong>50 Hz</strong>: 50 vollständige Schwingungen pro Sekunde.</p>
${FIG.chain([[`f = 50 Hz`, `Frequenz`], [`T = 1/f = 20 ms`, `Periodendauer`], [`100 × pro Sekunde`, `wechselt die Richtung`]])}
<div class="tip"><b class="t">Warum Wechselstrom?</b>Wechselspannung lässt sich mit Transformatoren einfach hoch- und heruntersetzen. Für den Transport über weite Strecken nimmt man Hochspannung: Bei gleicher Leistung fließt weniger Strom, die Leitungsverluste (P = I²·R) sinken drastisch.</div>` },
{ h: `230 V – eigentlich 325 V`, b: `
${FIG.sine()}
<p>Die 230 V sind der <strong>Effektivwert</strong>: Eine Wechselspannung mit 230 V effektiv erzeugt in einem Widerstand dieselbe Wärme wie 230 V Gleichspannung.</p>
<div class="formula">û = U · √2 ≈ 325 V</div>
<p>Der Scheitelwert (Spitzenwert) liegt also bei rund 325 V, Spitze-Spitze sind es etwa 650 V. Messgeräte zeigen den Effektivwert an. Bei verzerrten Kurvenformen braucht es ein Gerät mit <strong>True RMS</strong>.</p>
<p>Die Netzspannung darf um ±10 % schwanken: 207 V bis 253 V.</p>` },
{ h: `Drehstrom: drei Phasen`, b: `
${FIG.phases()}
<p>Das Niederspannungsnetz hat drei Außenleiter <strong>L1, L2, L3</strong>, deren Spannungen jeweils um <strong>120°</strong> versetzt sind, plus den Neutralleiter N.</p>
${FIG.chain([[`230 V`, `zwischen Außenleiter und N`], [`400 V`, `zwischen zwei Außenleitern`], [`400 = 230 · √3`, `Verkettungsfaktor √3 ≈ 1,73`]])}
<p>Bei gleichmäßiger (symmetrischer) Belastung aller drei Phasen heben sich die Ströme im Neutralleiter auf: Er ist stromlos.</p>
<p>Die versetzten Phasen erzeugen in Motoren ein <strong>Drehfeld</strong>. Drehstrommotoren laufen dadurch ohne Hilfsmittel an. Standard ist das Rechtsdrehfeld mit der Folge L1–L2–L3.</p>
<p>Typische Drehstromverbraucher: Herd, Durchlauferhitzer, Wallbox, Wärmepumpe, Werkstattmaschinen.</p>` },
{ h: `Stern und Dreieck`, b: `
${FIG.chain([[`Sternschaltung (Y)`, `Jede Wicklung liegt an 230 V. Enden im Sternpunkt verbunden.`], [`Dreieckschaltung (Δ)`, `Jede Wicklung liegt an 400 V zwischen zwei Außenleitern.`]])}
<p>Im Dreieck nimmt ein Verbraucher die dreifache Leistung auf wie im Stern. Deshalb nutzt man bei größeren Motoren den <strong>Stern-Dreieck-Anlauf</strong>: im Stern anlaufen (ein Drittel Anlaufstrom), dann auf Dreieck umschalten.</p>
<div class="formula">P = √3 · U · I · cos φ</div>
<div class="tip"><b class="t">Beispiel Wallbox</b>11 kW an 400 V, cos φ = 1:<br>I = 11000 W / (1,73 · 400 V) ≈ <strong>15,9 A</strong> pro Außenleiter. Daher: 3 × 16 A.</div>` },
{ h: `Wirk-, Blind- und Scheinleistung`, b: `
<p>Bei rein ohmschen Verbrauchern (Heizung) sind Strom und Spannung im Takt. Spulen (Motoren, Trafos) lassen den Strom <strong>nacheilen</strong>, Kondensatoren lassen ihn <strong>voreilen</strong>. Die Verschiebung heißt Phasenverschiebungswinkel φ.</p>
${FIG.chain([[`Scheinleistung S`, `S = U · I in VA`], [`Wirkleistung P`, `P = S · cos φ in W – wird wirklich genutzt`], [`Blindleistung Q`, `pendelt hin und her, in var`]])}
<p>cos φ heißt <strong>Leistungsfaktor</strong>. Bei cos φ = 1 ist alles Wirkleistung. Blindleistung belastet trotzdem Leitungen und Trafos – Großverbraucher kompensieren sie mit Kondensatoren.</p>` }
],
quiz: [
[`Welche Netzfrequenz gilt in Deutschland?`, [`50 Hz`, `60 Hz`, `230 Hz`, `100 Hz`], `Europa: 50 Hz. Nordamerika nutzt 60 Hz.`],
[`Wie hoch ist der Scheitelwert bei 230 V Effektivwert?`, [`Etwa 325 V`, `230 V`, `400 V`, `Etwa 163 V`], `û = 230 V · √2 ≈ 325 V.`],
[`Welche Spannung liegt zwischen zwei Außenleitern?`, [`400 V`, `230 V`, `460 V`, `690 V`], `230 V · √3 ≈ 400 V.`],
[`Um wie viel Grad sind die drei Phasen versetzt?`, [`120°`, `90°`, `180°`, `60°`], `360° / 3 = 120°.`],
[`Wie oft wechselt der Strom bei 50 Hz pro Sekunde die Richtung?`, [`100-mal`, `50-mal`, `25-mal`, `230-mal`], `Pro Periode zweimal, also 2 · 50 = 100.`],
[`Wann ist der Neutralleiter bei Drehstrom stromlos?`, [`Bei symmetrischer Belastung aller drei Phasen`, `Immer`, `Nie`, `Nur bei Gleichstrom`], `Die drei versetzten Ströme heben sich dann im N auf.`],
[`Warum nutzt man im Netz Wechselstrom?`, [`Er lässt sich mit Trafos einfach transformieren`, `Er ist völlig ungefährlich`, `Er hat keine Leitungsverluste`, `Batterien laden damit besser`], `Transformation ermöglicht verlustarme Hochspannungsübertragung.`],
[`Wie berechnet man die Wirkleistung bei Drehstrom?`, [`P = √3 · U · I · cos φ`, `P = U · I / √3`, `P = 3 · U² · I`, `P = U · I · f`], `U ist dabei die Außenleiterspannung 400 V.`]
]},

{ id: `haus`, ic: `house`, t: `Vom Netz bis zur Steckdose`, s: `Hausanschluss, Zählerschrank, Verteiler, Erdung und wer was darf.`,
pages: [
{ h: `Der Weg des Stroms ins Haus`, b: `
${FIG.chain([[`Ortsnetztrafo`, `10/20 kV → 400/230 V`], [`Hausanschlusskasten`, `HAK mit NH-Sicherungen`], [`Zählerschrank`, `SH-Schalter, Zähler, Überspannungsschutz`], [`Stromkreisverteiler`, `FI/RCD und LS-Schalter`], [`Endstromkreis`, `Steckdosen, Licht, Geräte`]])}
<p>Das Erdkabel des Netzbetreibers endet im <strong>Hausanschlusskasten (HAK)</strong>, meist im Keller oder Hausanschlussraum. Er ist verplombt und gehört dem Netzbetreiber. Ab hier beginnt die <strong>Kundenanlage</strong>.</p>
<p>Die NH-Sicherungen im HAK schützen die Hauptleitung zum Zählerschrank.</p>` },
{ h: `Zählerschrank & Verteiler`, b: `
<ul><li><strong>SH-Schalter</strong> (selektiver Hauptleitungsschutzschalter): sitzt vor dem Zähler, schützt die Hauptleitung und löst erst aus, wenn die nachgeschalteten LS-Schalter es nicht schaffen.</li>
<li><strong>Zähler</strong>: moderne Messeinrichtung oder intelligentes Messsystem (Smart Meter mit Kommunikationsmodul).</li>
<li><strong>Überspannungsschutz</strong> (SPD Typ 1/2): leitet Überspannungen aus Blitz und Schalthandlungen ab.</li>
<li><strong>Stromkreisverteiler</strong>: FI-Schutzschalter (RCD), Leitungsschutzschalter (LS), ggf. Brandschutzschalter (AFDD), Hutschienengeräte wie Stromstoßschalter oder Klingeltrafo.</li></ul>
<div class="tip"><b class="t">Praxistipp</b>Jeder Stromkreis gehört eindeutig beschriftet. Wer nachts im Dunkeln den richtigen LS sucht, weiß warum.</div>` },
{ h: `Stromkreise planen`, b: `
<p>Eine gute Aufteilung sorgt dafür, dass ein Fehler nicht das ganze Haus lahmlegt. Orientierung geben DIN 18015 und die Ausstattungswerte nach RAL-RG 678 (1 bis 3 Sterne).</p>
<p>Eigene Stromkreise bekommen typischerweise:</p>
${FIG.chain([[`Elektroherd`, `Drehstrom, 5-adrig`], [`Backofen`, `wenn separat`], [`Waschmaschine`, `eigener Kreis`], [`Trockner`, `eigener Kreis`], [`Geschirrspüler`, `eigener Kreis`], [`Durchlauferhitzer`, `Drehstrom, großer Querschnitt`]])}
<ul><li>Beleuchtung und Steckdosen sinnvollerweise auf getrennte Kreise.</li>
<li>Raumweise aufteilen, große Räume auf mehrere Kreise.</li>
<li>Stromkreise auf <strong>mehrere FI-Schutzschalter</strong> verteilen. Löst einer aus, bleibt der Rest in Betrieb.</li>
<li>Außensteckdosen, Garten, Garage separat.</li></ul>` },
{ h: `Erdung & Potentialausgleich`, b: `
<p>Neubauten bekommen einen <strong>Fundamenterder</strong> oder Ringerder (DIN 18014). Er führt zur <strong>Haupterdungsschiene</strong> (Potentialausgleichsschiene).</p>
<p>Dort werden verbunden:</p>
${FIG.chain([[`Erder`, `Fundament- oder Ringerder`], [`PE / PEN`, `Schutzleiter der Hauptleitung`], [`Wasser`, `metallene Leitungen`], [`Gas`, `metallene Leitungen`], [`Heizung`, `Vor- und Rücklauf`], [`Antenne & Blitzschutz`, `falls vorhanden`]])}
<div class="merke"><b class="t">Wozu?</b>Der Schutzpotentialausgleich bringt alle leitfähigen Teile auf dasselbe Potential. Im Fehlerfall entsteht zwischen Wasserhahn und Gerätegehäuse keine gefährliche Spannung.</div>` },
{ h: `Wer darf was?`, b: `
<p>In Deutschland regelt die NAV (§ 13): Arbeiten an der elektrischen Anlage hinter der Hausanschlusssicherung dürfen – außer durch den Netzbetreiber – nur von einem <strong>in ein Installateurverzeichnis eingetragenen Unternehmen</strong> ausgeführt werden.</p>
<p>Dazu kommen Unfallverhütungsvorschriften (DGUV Vorschrift 3) und die Normenreihe DIN VDE 0100 für das Errichten von Anlagen.</p>
<div class="warn"><b class="t">Wichtig</b>Diese App frischt Grundlagen auf. Sie ersetzt keine Ausbildung, keine Normen und keine Elektrofachkraft. Bei realen Arbeiten gelten immer die <a href="#m-regeln">5 Sicherheitsregeln</a>.</div>` }
],
quiz: [
[`Wo beginnt typischerweise die Kundenanlage?`, [`Hinter dem Hausanschlusskasten`, `Hinter der Steckdose`, `Hinter dem LS-Schalter`, `Am Ortsnetztrafo`], `Der HAK ist die Eigentumsgrenze zum Netzbetreiber.`],
[`Was macht der SH-Schalter?`, [`Er schützt die Hauptleitung selektiv zu den nachgeschalteten LS`, `Er misst den Verbrauch`, `Er schützt Personen vor Fehlerströmen`, `Er dimmt das Licht`], `Selektiv: Er löst erst aus, wenn der nachgeordnete LS es nicht tut.`],
[`Welcher Verbraucher bekommt typischerweise einen eigenen Drehstromkreis?`, [`Elektroherd`, `Stehlampe`, `Handyladegerät`, `Fernseher`], `Herde laufen meist an 400 V mit 5-adriger Zuleitung.`],
[`Was gehört an die Haupterdungsschiene?`, [`Erder, PE, metallene Wasser-, Gas- und Heizungsrohre`, `Nur die Neutralleiter der Steckdosen`, `Die Adern der Telefonleitung`, `Die Lichtschalter`], `Das ist der Schutzpotentialausgleich.`],
[`Auf welche Spannung setzt der Ortsnetztrafo herunter?`, [`400/230 V`, `110 kV`, `12 V`, `1000 V`], `Mittelspannung (10/20 kV) → Niederspannung 400/230 V.`],
[`Warum verteilt man Stromkreise auf mehrere FI-Schutzschalter?`, [`Damit beim Auslösen nicht die ganze Wohnung ausfällt`, `Weil ein FI nur drei Steckdosen versorgen kann`, `Damit die Spannung höher wird`, `Weil jede Lampe einen eigenen FI braucht`], `Verfügbarkeit: Ein Fehler soll nur einen Teil abschalten.`],
[`Wozu dient der Schutzpotentialausgleich?`, [`Er verhindert gefährliche Spannungsunterschiede zwischen leitfähigen Teilen`, `Er spart Strom`, `Er misst den Verbrauch`, `Er zieht Blitze an`], `Alles auf gleichem Potential – keine gefährliche Berührungsspannung dazwischen.`]
]},

{ id: `leitung`, ic: `cable`, t: `Leitungen & Querschnitte`, s: `Aderfarben, Leitungstypen, Belastbarkeit, Spannungsfall, Installationszonen.`,
pages: [
{ h: `Aderfarben`, b: `
${FIG.wires()}
<div class="merke"><b class="t">Merke</b>Grün-gelb ist ausschließlich für den Schutzleiter (PE oder PEN). Blau ist der Neutralleiter. Braun, schwarz und grau sind Außenleiter.</div>
<p>In einer 3-adrigen Leitung (z. B. NYM-J 3×1,5) gibt es braun, blau und grün-gelb. In einer 5-adrigen braun, schwarz, grau, blau, grün-gelb.</p>
<div class="warn"><b class="t">Altanlagen</b>In alten Installationen findet man andere Farben – etwa grau als Neutralleiter oder in sehr alten Anlagen rot als Schutzleiter. Nie nach Farbe vermuten: immer messen.</div>` },
{ h: `Leitungstypen`, b: `
${FIG.tbl([`Typ`, `Einsatz`], [[`NYM-J`, `Mantelleitung, Standard in Gebäuden: auf, im und unter Putz`], [`NYY-J`, `Kabel für Erdverlegung und außen`], [`H07V-U / -K`, `Einzelader im Rohr oder im Verteiler (U eindrähtig, K feindrähtig)`], [`H05VV-F`, `PVC-Schlauchleitung, Gerätezuleitung im Haushalt`], [`H07RN-F`, `Gummischlauchleitung, robust, Baustelle und außen`], [`NYIF`, `Stegleitung im Putz, heute kaum noch üblich`]])}
<p>Die Bezeichnung <strong>3×1,5</strong> heißt: 3 Adern mit je 1,5 mm² Querschnitt. Das <strong>J</strong> steht für „mit grün-gelber Schutzleiterader“, <strong>O</strong> für ohne.</p>` },
{ h: `Querschnitt & Absicherung`, b: `
<p>Je größer der Querschnitt, desto mehr Strom verträgt die Leitung, ohne zu heiß zu werden. Wie viel genau, hängt stark von der <strong>Verlegeart</strong> und der <strong>Häufung</strong> ab (DIN VDE 0298-4).</p>
${FIG.tbl([`Querschnitt Cu`, `Belastbarkeit Iz*`, `typischer LS`], [[`1,5 mm²`, `19,5 A`, `B16`], [`2,5 mm²`, `27 A`, `B20 (oft B16)`], [`4 mm²`, `36 A`, `25–32 A`], [`6 mm²`, `46 A`, `32–40 A`], [`10 mm²`, `63 A`, `50 A`]])}
<p class="small mute">* Richtwerte für Verlegeart C (direkt auf oder in der Wand), zwei belastete Adern, 30 °C. Andere Bedingungen ergeben andere Werte.</p>
<div class="warn"><b class="t">Wärmedämmung</b>In wärmegedämmten Wänden (Verlegeart A1) verträgt 1,5 mm² nur etwa 15,5 A – dann B13 oder B10. Auch gebündelte Leitungen müssen abgemindert werden.</div>` },
{ h: `Spannungsfall`, b: `
<p>An jeder Leitung fällt Spannung ab, denn Hin- und Rückleiter sind Widerstände in Reihe zum Verbraucher. Für Wechselstrom gilt:</p>
<div class="formula">ΔU = 2 · l · I · cos φ / (κ · A)</div>
<p>l = einfache Leitungslänge in m, κ (Kupfer) = 56 m/(Ω·mm²), A = Querschnitt in mm². Bei Drehstrom wird die 2 durch √3 ersetzt.</p>
<p>Empfehlung nach DIN 18015-1: höchstens <strong>3 %</strong> Spannungsfall vom Zähler bis zum Verbraucher.</p>
<div class="tip"><b class="t">Beispiel</b>25 m, 16 A, 1,5 mm²: ΔU = 2·25·16 / (56·1,5) ≈ 9,5 V = <strong>4,1 %</strong>. Zu viel!<br>Mit 2,5 mm²: ≈ 5,7 V = 2,5 %. Passt.</div>
<p>Rechne eigene Beispiele im <a href="#labor">Leitungs-Check</a>.</p>` },
{ h: `Installationszonen`, b: `
${FIG.zones()}
<p>Damit niemand beim Bohren eine Leitung trifft, werden Leitungen in festgelegten Zonen verlegt (DIN 18015-3):</p>
<ul><li>Waagerecht: <strong>15–45 cm</strong> unter der Decke und über dem Fußboden, Vorzugsmaß 30 cm.</li>
<li>In Räumen mit Arbeitsflächen (Küche) zusätzlich 90–130 cm über dem Boden, Vorzugsmaß 100 cm.</li>
<li>Senkrecht: <strong>10–30 cm</strong> neben Tür- und Fensterkanten und Raumecken, Vorzugsmaß 15 cm.</li>
<li>Leitungen werden nie schräg verlegt.</li></ul>
<p>Üblich sind Schalter auf etwa 105 cm und Steckdosen auf etwa 30 cm Höhe. Vor dem Bohren trotzdem mit einem Leitungssucher prüfen.</p>` }
],
quiz: [
[`Welche Farbe hat der Schutzleiter?`, [`Grün-gelb`, `Blau`, `Braun`, `Schwarz`], `Grün-gelb ist exklusiv für PE bzw. PEN.`],
[`Welche Farbe hat der Neutralleiter?`, [`Blau`, `Grün-gelb`, `Braun`, `Rot`], `N ist blau.`],
[`Was bedeutet NYM-J 5×2,5?`, [`5 Adern mit je 2,5 mm², inkl. grün-gelber Ader`, `2,5 Adern mit je 5 mm²`, `5 m lang mit 2,5 mm²`, `Für 5 kV geeignet`], `Aderzahl × Querschnitt; J = mit Schutzleiter.`],
[`Welcher LS ist für 1,5 mm² Cu bei normaler Verlegung typisch?`, [`B16`, `B32`, `C63`, `B50`], `1,5 mm² in Verlegeart C verträgt rund 19,5 A → B16.`],
[`Wofür steht das „J“ in NYM-J?`, [`Mit grün-gelber Schutzleiterader`, `Für Jahrgang`, `Für Erdverlegung`, `Für feindrähtig`], `J = mit, O = ohne grün-gelbe Ader.`],
[`Welcher Spannungsfall wird vom Zähler bis zum Verbraucher maximal empfohlen?`, [`3 %`, `10 %`, `0,1 %`, `25 %`], `Empfehlung nach DIN 18015-1.`],
[`Vorzugsmaß der oberen waagerechten Installationszone?`, [`30 cm unter der Decke`, `Direkt an der Decke`, `1 m unter der Decke`, `Es gibt keine Zone, beliebig`], `Zone 15–45 cm, Vorzugsmaß 30 cm.`],
[`Welche Leitung nimmt man für eine robuste, flexible Baustellen-Verlängerung?`, [`H07RN-F`, `NYM-J`, `NYIF`, `H07V-U`], `Gummischlauchleitung: flexibel, robust, für außen.`],
[`Die Leitung wird doppelt so lang. Was passiert mit dem Spannungsfall?`, [`Er verdoppelt sich`, `Er halbiert sich`, `Er bleibt gleich`, `Er wird null`], `ΔU ist proportional zur Länge.`]
]},

{ id: `sicherung`, ic: `fuse`, t: `Absichern: LS & Sicherungen`, s: `Überlast, Kurzschluss, B/C/D, Schmelzsicherungen und Abschaltbedingung.`,
pages: [
{ h: `Wozu Überstromschutz?`, b: `
<p>Überstromschutzeinrichtungen schützen die <strong>Leitung</strong> vor zu hohem Strom:</p>
${FIG.chain([[`Überlast`, `etwas zu viel Strom über längere Zeit → Leitung wird heiß, Isolation altert, Brandgefahr`], [`Kurzschluss`, `riesiger Strom in kürzester Zeit → muss sofort abgeschaltet werden`]])}
<div class="merke"><b class="t">Merke</b>Der LS-Schalter schützt die Leitung – nicht den Menschen. Für den Personenschutz gegen Stromschlag ist der FI-Schutzschalter zuständig.</div>
<p>Die Grundregel für die Auswahl:</p>
<div class="formula">I<sub>b</sub> ≤ I<sub>n</sub> ≤ I<sub>z</sub></div>
<p>Betriebsstrom des Verbrauchers ≤ Nennstrom der Sicherung ≤ Belastbarkeit der Leitung.</p>` },
{ h: `So funktioniert ein LS-Schalter`, b: `
<p>Ein Leitungsschutzschalter hat zwei Auslöser:</p>
${FIG.chain([[`Thermisch`, `Bimetall erwärmt sich und biegt sich – langsam, für Überlast`], [`Magnetisch`, `Spule zieht bei hohem Strom einen Anker – in Millisekunden, für Kurzschluss`]])}
<p>Der entstehende Lichtbogen wird in einer <strong>Löschkammer</strong> aufgeteilt und gelöscht.</p>
<p>Aufdruck <strong>B16</strong>: Charakteristik B, Nennstrom 16 A. Die Zahl im Kästchen (z. B. 6000) ist das Schaltvermögen: Bis 6000 A Kurzschlussstrom kann er sicher abschalten.</p>
<p>Thermisch gilt (bis 63 A): beim 1,13-fachen Nennstrom darf er eine Stunde lang nicht auslösen, beim 1,45-fachen muss er innerhalb einer Stunde auslösen.</p>` },
{ h: `B, C, D – die Charakteristiken`, b: `
<p>Die Charakteristik legt fest, ab welchem Vielfachen des Nennstroms der magnetische Auslöser sofort abschaltet:</p>
${FIG.bars([[`B – Hausinstallation, Steckdosen, Licht`, `3–5 × In`, 10, 15], [`C – Motoren, Geräte mit hohem Einschaltstrom`, `5–10 × In`, 25, 25], [`D – Trafos, große Motoren`, `10–20 × In`, 50, 50]], `Skala 0 bis 20 × Nennstrom`)}
<p>Ein B16 schaltet also spätestens bei 5 × 16 A = 80 A sofort ab. Ein C16 erst bei bis zu 160 A – dafür verträgt er kurze Einschaltspitzen, etwa beim Anlauf eines Kompressors.</p>
<div class="tip"><b class="t">Praxis</b>Fliegt ein B-Automat beim Einschalten einer großen LED-Gruppe oder Werkstattmaschine, kann C die Lösung sein – aber nur, wenn die Abschaltbedingung (Schleifenimpedanz) dann noch eingehalten wird.</div>` },
{ h: `Schmelzsicherungen`, b: `
<p>Schmelzsicherungen enthalten einen Schmelzleiter, der bei Überstrom durchbrennt. Sie müssen danach ersetzt werden.</p>
<ul><li><strong>D0 (Neozed)</strong> und <strong>D (Diazed)</strong>: Schraubsicherungen in Verteilungen.</li>
<li><strong>NH</strong>: Niederspannungs-Hochleistungssicherung, z. B. im Hausanschlusskasten.</li>
<li>Betriebsklasse <strong>gG</strong>: Ganzbereichsschutz für Leitungen.</li></ul>
${FIG.tbl([`Nennstrom`, `Farbe`], [[`6 A`, `grün`], [`10 A`, `rot`], [`16 A`, `grau`], [`20 A`, `blau`], [`25 A`, `gelb`], [`35 A`, `schwarz`], [`50 A`, `weiß`], [`63 A`, `kupfer`]])}
<div class="warn"><b class="t">Niemals</b>Sicherungen flicken oder überbrücken. Die Passschraube verhindert, dass eine größere Patrone eingesetzt wird.</div>` },
{ h: `Abschaltbedingung & Selektivität`, b: `
<p>Berührt ein Außenleiter ein Metallgehäuse (Körperschluss), fließt der Fehlerstrom über den Schutzleiter zurück. Die Schutzeinrichtung muss dann schnell abschalten. Im TN-System gilt für Endstromkreise bis 32 A: <strong>0,4 s</strong>.</p>
<p>Damit der Fehlerstrom groß genug ist, darf die Impedanz der Fehlerschleife nicht zu groß sein:</p>
<div class="formula">Z<sub>s</sub> ≤ U<sub>0</sub> / I<sub>a</sub></div>
<div class="tip"><b class="t">Beispiel B16</b>I<sub>a</sub> = 5 · 16 A = 80 A → Z<sub>s</sub> ≤ 230 V / 80 A ≈ <strong>2,87 Ω</strong>. Lange, dünne Leitungen können das reißen.</div>
<p><strong>Selektivität</strong>: Bei einem Fehler soll nur die Schutzeinrichtung auslösen, die dem Fehler am nächsten ist. Kette: LS im Verteiler → SH-Schalter → NH-Sicherung im HAK.</p>` },
{ h: `AFDD & Überspannungsschutz`, b: `
<p>Der <strong>Brandschutzschalter (AFDD)</strong> erkennt Fehlerlichtbögen – etwa durch eine gequetschte Leitung oder eine lose Klemme. Solche Lichtbögen sind oft zu klein für LS und FI, können aber Brände auslösen. In bestimmten Bereichen gefordert, sonst empfohlen.</p>
<p>Der <strong>Überspannungsschutz (SPD)</strong> leitet Spannungsspitzen ab:</p>
${FIG.chain([[`Typ 1`, `Blitzstromableiter, am Gebäudeeintritt`], [`Typ 2`, `Überspannungsableiter im Verteiler`], [`Typ 3`, `Geräteschutz nahe am Endgerät`]])}
<p>Für Neubauten ist Überspannungsschutz heute in der Regel gefordert.</p>` }
],
quiz: [
[`Was schützt ein LS-Schalter in erster Linie?`, [`Die Leitung vor Überlast und Kurzschluss`, `Menschen vor Stromschlag`, `Geräte vor Blitzeinschlag`, `Den Zähler vor Manipulation`], `Personenschutz ist Aufgabe des FI-Schutzschalters.`],
[`Welcher Auslöser reagiert auf einen Kurzschluss?`, [`Der magnetische`, `Der thermische (Bimetall)`, `Der Fehlerstromauslöser`, `Der Zeitauslöser`], `Die Spule schaltet in Millisekunden ab.`],
[`Bei welchem Vielfachen des Nennstroms löst Charakteristik C magnetisch aus?`, [`5–10 × In`, `3–5 × In`, `10–20 × In`, `1,13 × In`], `B: 3–5, C: 5–10, D: 10–20.`],
[`Für einen Motor mit hohem Anlaufstrom nimmt man eher …`, [`Charakteristik C`, `Charakteristik B`, `gar keinen LS`, `einen kleineren B-Automaten`], `C verträgt höhere Einschaltspitzen.`],
[`Welche Farbe hat eine 16-A-Neozed-Patrone?`, [`Grau`, `Rot`, `Blau`, `Gelb`], `10 A rot, 16 A grau, 20 A blau, 25 A gelb.`],
[`Welche Bedingung gilt für die Auswahl?`, [`Ib ≤ In ≤ Iz`, `In ≥ Iz ≥ Ib`, `Iz ≤ Ib`, `In = 2 · Iz`], `Die Sicherung darf nie größer sein als die Leitung verträgt.`],
[`Max. Schleifenimpedanz für B16 an 230 V (Ia = 5 · In)?`, [`Etwa 2,87 Ω`, `14,4 Ω`, `0,5 Ω`, `28,7 Ω`], `230 V / 80 A ≈ 2,87 Ω.`],
[`Was erkennt ein AFDD?`, [`Fehlerlichtbögen`, `Fehlerströme gegen Erde ab 30 mA`, `Überspannung durch Blitz`, `Den Ausfall einer Phase`], `Arc Fault Detection Device – Fehlerlichtbogenschutz.`],
[`Eine Sicherung löst immer wieder aus. Was tun?`, [`Ursache suchen (Überlast, Defekt) – nie überbrücken`, `Eine größere Sicherung einsetzen`, `Die Sicherung überbrücken`, `Den Schalthebel festkleben`], `Die Sicherung zeigt ein Problem an, sie ist nicht das Problem.`]
]},

{ id: `fi`, ic: `fi`, t: `FI-Schutzschalter (RCD)`, s: `Differenzstrom, 30 mA, Typen, Grenzen und Fehlersuche.`,
pages: [
{ h: `Das Prinzip`, b: `
<p>Im FI-Schutzschalter (RCD) laufen <strong>alle aktiven Leiter</strong> – also L und N, bei Drehstrom L1, L2, L3 und N – durch einen Ringkern, den Summenstromwandler.</p>
<p>Im Normalfall fließt genauso viel Strom hin wie zurück. Die Magnetfelder heben sich auf. Fließt aber ein Teil des Stroms über einen anderen Weg ab – etwa über einen Menschen zur Erde – fehlt er im Rückleiter:</p>
${FIG.chain([[`Hin (L)`, `10,000 A`], [`Zurück (N)`, `9,970 A`], [`Differenz`, `0,030 A = 30 mA → Auslösung`]])}
<p>Die Differenz erzeugt im Ringkern ein Magnetfeld, das in einer Sekundärwicklung eine Spannung induziert. Der Auslöser trennt alle Leiter.</p>` },
{ h: `30 mA & Auslösezeiten`, b: `
${FIG.chain([[`30 mA`, `Personenschutz (zusätzlicher Schutz)`], [`300 mA`, `Brandschutz`]])}
<p>Ein RCD mit I<sub>Δn</sub> = 30 mA darf zwischen <strong>50 % und 100 %</strong> des Bemessungsdifferenzstroms auslösen, also zwischen 15 und 30 mA.</p>
${FIG.chain([[`bei IΔn`, `spätestens nach 300 ms`], [`bei 5 × IΔn`, `spätestens nach 40 ms`]])}
<p>Gefordert ist ein 30-mA-RCD unter anderem für Steckdosen bis 32 A, für Endstromkreise im Außenbereich, für Beleuchtung in Wohnungen und für alle Stromkreise im Bad (DIN VDE 0100-410 und -701).</p>` },
{ h: `Was ein FI nicht kann`, b: `
<div class="warn"><b class="t">Grenze 1: keine Überlast</b>Ein RCD schützt nicht vor Überlast oder Kurzschluss. Dafür braucht es zusätzlich einen LS – oder einen kombinierten FI/LS (RCBO).</div>
<div class="warn"><b class="t">Grenze 2: L und N gleichzeitig</b>Berührt man L und N gleichzeitig und steht dabei isoliert, fließt der Strom durch den Körper hin und wieder zurück. Es gibt keine Differenz – der RCD löst nicht aus.</div>
<div class="warn"><b class="t">Grenze 3: kein Freibrief</b>Ein RCD ersetzt nie die <a href="#m-regeln">5 Sicherheitsregeln</a>. Auch 30 mA können je nach Dauer und Weg gefährlich sein, der RCD begrenzt nur die Zeit.</div>` },
{ h: `RCD-Typen`, b: `
${FIG.tbl([`Typ`, `erfasst`, `Einsatz`], [[`AC`, `nur sinusförmige Fehlerströme`, `in Deutschland nicht mehr zulässig`], [`A`, `+ pulsierende Gleichfehlerströme`, `Standard im Haushalt`], [`F`, `+ Mischfrequenzen`, `Geräte mit Frequenzumrichter, z. B. Waschmaschine`], [`B`, `+ glatte Gleichfehlerströme`, `Wallbox ohne DC-Erkennung, PV, Wärmepumpe mit Umrichter`]])}
<p>Viele Wallboxen haben eine eingebaute 6-mA-DC-Fehlerstromerkennung. Dann reicht davor ein Typ A. Sonst braucht es Typ B.</p>` },
{ h: `Prüfen & Fehlersuche`, b: `
<p>Die <strong>Prüftaste</strong> regelmäßig drücken (Herstellerangabe, meist halbjährlich). Sie testet die Mechanik – eine vollständige Messung ersetzt sie nicht.</p>
<h3>Der FI fliegt sofort wieder raus</h3>
<ol class="steps"><li>Alle LS hinter dem RCD ausschalten.</li><li>RCD einschalten.</li><li>LS einzeln zuschalten, bis der RCD auslöst.</li><li>Im betroffenen Kreis Geräte ausstecken und einzeln prüfen.</li></ol>
<p>Häufige Ursachen:</p>
<ul><li>Feuchtigkeit in Außensteckdosen oder Abzweigdosen</li><li>defekte Heizelemente (Wasserkocher, Waschmaschine, Spülmaschine)</li><li>Neutralleiter zweier Stromkreise vertauscht oder verbunden, besonders bei Kreisen an verschiedenen RCDs</li><li>Isolationsschaden durch Nagel oder Dübel</li></ul>` }
],
quiz: [
[`Was misst ein FI-Schutzschalter?`, [`Die Differenz zwischen hin- und rückfließendem Strom`, `Die Netzspannung`, `Die Leistung`, `Die Temperatur der Leitung`], `Summenstromwandler: hin minus zurück.`],
[`Welcher Bemessungsdifferenzstrom dient dem Personenschutz?`, [`30 mA`, `300 mA`, `16 A`, `3 A`], `30 mA – 300 mA ist Brandschutz.`],
[`Man berührt gleichzeitig L und N und steht isoliert. Löst der FI aus?`, [`Nein, der Strom fließt hin und zurück – keine Differenz`, `Ja, immer`, `Nur bei Typ B`, `Nur bei 300 mA`], `Der Körper wirkt wie ein Verbraucher.`],
[`Schützt ein FI vor Überlast?`, [`Nein, dafür braucht es einen LS oder RCBO`, `Ja, immer`, `Nur Typ F`, `Nur bei Drehstrom`], `RCD erkennt nur Fehlerströme.`],
[`Welcher Typ erfasst auch glatte Gleichfehlerströme?`, [`Typ B`, `Typ AC`, `Typ A`, `Typ F`], `Typ B – z. B. für bestimmte Wallboxen und PV.`],
[`Maximale Auslösezeit bei IΔn (allgemeiner Typ)?`, [`300 ms`, `3 s`, `5 s`, `1 min`], `Bei 5 × IΔn sogar 40 ms.`],
[`Ein 30-mA-RCD bei 20 mA Fehlerstrom …`, [`darf auslösen, muss aber nicht`, `muss sofort auslösen`, `darf nie auslösen`, `wird dabei zerstört`], `Auslösebereich 50–100 % von IΔn, also 15–30 mA.`],
[`Der FI löst beim Einschalten der Waschmaschine aus. Wahrscheinlichste Ursache?`, [`Isolationsfehler im Gerät, z. B. defektes Heizelement`, `Der LS ist zu klein`, `Der Zähler ist voll`, `Die Netzspannung ist zu niedrig`], `Ein Fehlerstrom zur Erde – typisch Heizstab oder Feuchtigkeit.`]
]},

{ id: `schutz`, ic: `shield`, t: `Schutzmaßnahmen & Netze`, s: `Basis- und Fehlerschutz, TN/TT, Schutzklassen, IP-Codes, Bad.`,
pages: [
{ h: `Basisschutz & Fehlerschutz`, b: `
${FIG.chain([[`Basisschutz`, `verhindert direktes Berühren aktiver Teile: Isolierung, Abdeckung, Gehäuse`], [`Fehlerschutz`, `wirkt, wenn im Fehlerfall Gehäuse Spannung führen: Schutzleiter + automatische Abschaltung, Schutzisolierung, Schutztrennung`], [`Zusätzlicher Schutz`, `RCD 30 mA, zusätzlicher Potentialausgleich`]])}
<div class="tip"><b class="t">Körperschluss bei Schutzklasse I</b>Eine lose Ader L berührt das Metallgehäuse der Waschmaschine. Über den Schutzleiter fließt sofort ein großer Fehlerstrom zurück. Der LS (oder RCD) schaltet ab, bevor jemand das Gehäuse anfasst und einen Schlag bekommt.</div>` },
{ h: `Netzsysteme`, b: `
<p>Die Buchstaben beschreiben die Erdung:</p>
<ul><li>1. Buchstabe – Quelle: <strong>T</strong> = Sternpunkt direkt geerdet, <strong>I</strong> = isoliert</li>
<li>2. Buchstabe – Gehäuse: <strong>N</strong> = mit dem Netz-Erder verbunden, <strong>T</strong> = eigener Erder</li>
<li>Zusatz: <strong>C</strong> = N und PE kombiniert (PEN), <strong>S</strong> = getrennt</li></ul>
${FIG.tbl([`System`, `Kennzeichen`, `Vorkommen`], [[`TN-C`, `PEN-Leiter durchgehend`, `nur bei großen Querschnitten, Altanlagen`], [`TN-S`, `N und PE durchgehend getrennt`, `ideal, EMV-freundlich`], [`TN-C-S`, `bis zum Aufteilungspunkt PEN, danach N + PE`, `in Deutschland am häufigsten`], [`TT`, `Gehäuse an eigenem Anlagenerder`, `je nach Netzbetreiber, RCD praktisch Pflicht`], [`IT`, `Quelle isoliert`, `OP-Säle, Industrie`]])}
<div class="merke"><b class="t">Merke</b>Nach der Aufteilung des PEN in N und PE dürfen diese nie wieder verbunden werden.</div>` },
{ h: `Schutzklassen`, b: `
${FIG.classes()}
<p>Schutzkleinspannung: höchstens <strong>50 V AC</strong> oder <strong>120 V DC</strong>. SELV ist ungeerdet und sicher getrennt (Sicherheitstransformator), PELV ist geerdet.</p>
<p>Geräte der Schutzklasse II haben einen Eurostecker oder Konturenstecker ohne Schutzkontakt.</p>` },
{ h: `IP-Schutzarten`, b: `
<p>Der IP-Code besteht aus zwei Ziffern: Die erste steht für Berührungs- und Fremdkörperschutz, die zweite für Wasserschutz. Ein X bedeutet „nicht geprüft“.</p>
${FIG.tbl([`Ziffer`, `1. Fremdkörper`, `2. Wasser`], [[`0`, `kein Schutz`, `kein Schutz`], [`1`, `≥ 50 mm (Handrücken)`, `senkrechtes Tropfwasser`], [`2`, `≥ 12,5 mm (Finger)`, `Tropfwasser bis 15° Neigung`], [`3`, `≥ 2,5 mm (Werkzeug)`, `Sprühwasser`], [`4`, `≥ 1 mm (Draht)`, `Spritzwasser allseitig`], [`5`, `staubgeschützt`, `Strahlwasser`], [`6`, `staubdicht`, `starkes Strahlwasser`], [`7`, `–`, `zeitweiliges Untertauchen`], [`8`, `–`, `dauerndes Untertauchen`], [`9`, `–`, `Hochdruck- und Dampfstrahl (9K)`]])}
${FIG.chain([[`IP20`, `trockene Innenräume`], [`IP44`, `Bad, geschützter Außenbereich`], [`IP65`, `Außenleuchte, frei bewittert`], [`IP67/68`, `Bodeneinbau, Teich`]])}` },
{ h: `Das Bad`, b: `
${FIG.bath()}
${FIG.tbl([`Bereich`, `Wo`, `Anforderung`], [[`0`, `Innenraum von Wanne oder Dusche`, `IPX7, nur SELV bis 12 V AC`], [`1`, `über Wanne/Dusche bis 2,25 m Höhe`, `IPX4 (IPX5 bei Strahlwasser)`], [`2`, `60 cm um Bereich 1 herum`, `IPX4`]])}
<ul><li>Steckdosen nur außerhalb der Bereiche 0, 1 und 2, also mindestens 60 cm von Wanne oder Duschrand.</li>
<li>Alle Stromkreise im Bad über RCD 30 mA.</li>
<li>Bei bodengleichen Duschen ohne Abtrennung gelten erweiterte Bereiche.</li></ul>` }
],
quiz: [
[`Woran erkennt man Schutzklasse II?`, [`Doppeltes Quadrat, kein Schutzleiter`, `Erdungszeichen`, `Raute mit III`, `Blitzpfeil`], `Doppelte oder verstärkte Isolierung.`],
[`Wie hoch darf Schutzkleinspannung (AC) höchstens sein?`, [`50 V`, `230 V`, `120 V`, `400 V`], `50 V AC bzw. 120 V DC.`],
[`Was gilt im TN-C-S-System nach der Aufteilung des PEN?`, [`N und PE dürfen nie wieder verbunden werden`, `N und PE werden an jeder Steckdose verbunden`, `Der PE entfällt`, `Der N wird geerdet und abgeklemmt`], `Sonst fließt Betriebsstrom über den Schutzleiter.`],
[`Was bedeutet das erste T in „TN“?`, [`Der Sternpunkt der Quelle ist direkt geerdet`, `Die Gehäuse haben einen eigenen Erder`, `Transformator`, `Typ`], `T = terre (Erde) an der Quelle.`],
[`Wogegen schützt IP44?`, [`Fremdkörper ab 1 mm und Spritzwasser`, `Staubdicht und Untertauchen`, `Nur gegen Berührung mit dem Finger`, `Gegen nichts`], `4 = Draht ≥ 1 mm, 4 = Spritzwasser allseitig.`],
[`Was bedeutet die 7 bei IP67?`, [`Zeitweiliges Untertauchen`, `Tropfwasser`, `Spritzwasser`, `Dampfstrahl`], `IP67: staubdicht und kurzzeitig untertauchbar.`],
[`Wie weit muss eine Steckdose im Bad von der Wanne mindestens entfernt sein?`, [`60 cm (außerhalb Bereich 2)`, `10 cm`, `Direkt daneben mit IP44`, `3 m`], `Bereich 2 reicht 60 cm über Bereich 1 hinaus.`],
[`Körperschluss bei einem Gerät der Schutzklasse I im TN-System. Was passiert?`, [`Fehlerstrom fließt über PE, die Schutzeinrichtung schaltet ab`, `Das Gehäuse bleibt dauerhaft unter Spannung, ohne Folgen`, `Der Zähler bleibt stehen`, `Die Lampe flackert, sonst nichts`], `Schutz durch automatische Abschaltung.`]
]},

{ id: `gefahr`, ic: `heart`, t: `Strom & Mensch`, s: `Körperwirkung, Berührungsspannung, Lichtbogen, Erste Hilfe.`,
pages: [
{ h: `Was Strom im Körper anrichtet`, b: `
<p>Entscheidend ist der <strong>Strom durch den Körper</strong> – dazu der Weg (Hand–Hand oder Hand–Fuß über das Herz), die Einwirkdauer und die Frequenz.</p>
${FIG.bars([[`Wahrnehmungsschwelle`, `ca. 0,5 mA`, 17], [`Loslassschwelle (Muskeln verkrampfen)`, `ca. 10 mA`, 50], [`FI-Schutzschalter löst aus`, `≤ 30 mA`, 62], [`Herzkammerflimmern möglich (je nach Dauer)`, `ab ca. 50 mA`, 67], [`230 V bei 1000 Ω Körperwiderstand`, `230 mA`, 84]], `Ungefähre Werte für 50 Hz Wechselstrom (nach IEC 60479), logarithmische Skala`)}
<p>Folgen: Muskelverkrampfung (man kann nicht loslassen), Herzrhythmusstörungen bis Kammerflimmern, innere Verbrennungen, Stürze durch die Schreckreaktion.</p>` },
{ h: `Körperwiderstand & Berührungsspannung`, b: `
<p>Der Körperwiderstand liegt grob bei <strong>1000 Ω</strong> – stark abhängig von Hautfeuchte, Kontaktfläche und Weg. Nasse Haut senkt ihn deutlich.</p>
<div class="formula">I = 230 V / 1000 Ω = 230 mA</div>
<p>Das ist lebensgefährlich. Deshalb gelten Grenzen für die dauerhaft zulässige Berührungsspannung:</p>
${FIG.chain([[`50 V AC`, `Wechselspannung`], [`120 V DC`, `Gleichspannung`], [`25 V AC / 60 V DC`, `in Bereichen der Landwirtschaft (Nutztiere)`]])}` },
{ h: `Lichtbogen & Brand`, b: `
<p>Ein Kurzschluss unter Spannung kann einen Lichtbogen erzeugen: mehrere tausend Grad, extreme Blendung, UV-Strahlung, umherspritzendes flüssiges Metall.</p>
<p><strong>Schutzausrüstung</strong> bei Arbeiten in der Nähe unter Spannung stehender Teile:</p>
<ul><li>VDE-isoliertes Werkzeug (1000 V)</li><li>Schutzbrille oder Gesichtsschutz</li><li>isolierende Handschuhe, schwer entflammbare Kleidung</li><li>isolierende Matten und Abdeckungen</li></ul>
<p>Häufige elektrische Brandursachen im Haus: lose Klemmen, Überlast, gequetschte Leitungen, Mehrfachsteckdosen-Kaskaden, beschädigte Geräteleitungen.</p>` },
{ h: `Erste Hilfe beim Stromunfall`, b: `
<ol class="steps">
<li><strong>Eigenschutz!</strong> Die Person nicht berühren, solange sie unter Spannung stehen könnte.</li>
<li><strong>Stromkreis unterbrechen:</strong> Stecker ziehen, LS oder Sicherung aus, Not-Aus drücken. Bei Hochspannung großen Abstand halten und auf Fachleute warten.</li>
<li><strong>Notruf 112</strong> wählen.</li>
<li><strong>Bewusstsein und Atmung prüfen.</strong> Keine normale Atmung: sofort Herzdruckmassage, AED (Defibrillator) holen lassen und benutzen.</li>
<li><strong>Immer ärztlich abklären</strong> – auch wenn es der Person gut geht. Herzrhythmusstörungen können verzögert auftreten.</li>
</ol>` }
],
quiz: [
[`Was ist für die Gefährlichkeit hauptsächlich entscheidend?`, [`Die Stromstärke durch den Körper, dazu Weg und Dauer`, `Die Farbe der Leitung`, `Die Länge der Leitung`, `Die Tageszeit`], `Strom, Stromweg und Einwirkdauer.`],
[`Ab etwa welchem Strom kann man einen umfassten Leiter nicht mehr loslassen?`, [`10 mA`, `1 A`, `0,01 mA`, `10 A`], `Loslassschwelle rund 10 mA.`],
[`Dauerhaft zulässige Berührungsspannung bei Wechselspannung?`, [`50 V`, `230 V`, `12 V`, `400 V`], `50 V AC, 120 V DC.`],
[`230 V, Körperwiderstand 1000 Ω. Welcher Strom fließt?`, [`230 mA`, `2,3 mA`, `23 A`, `4,3 mA`], `I = U/R = 230/1000 A = 0,23 A.`],
[`Was ist der erste Schritt bei einem Stromunfall?`, [`Eigenschutz und Stromkreis unterbrechen`, `Person sofort wegziehen`, `Wasser darüber gießen`, `Abwarten`], `Wer anfasst, wird selbst Teil des Stromkreises.`],
[`Nach einem Stromschlag geht es der Person gut. Was tun?`, [`Trotzdem ärztlich abklären lassen`, `Weiterarbeiten`, `Einen Kaffee trinken`, `Nur bei Schmerzen zum Arzt`], `Herzrhythmusstörungen können verzögert auftreten.`],
[`Welches Werkzeug bei Arbeiten in der Nähe aktiver Teile?`, [`VDE-isoliertes Werkzeug (1000 V)`, `Normales Werkzeug`, `Werkzeug mit Gummiband umwickelt`, `Egal, wenn man Handschuhe trägt`], `Geprüfte Isolierung nach Norm.`]
]},

{ id: `regeln`, ic: `lock`, t: `Die 5 Sicherheitsregeln`, s: `Freischalten bis Abdecken, richtig prüfen, richtig wieder einschalten.`,
pages: [
{ h: `Die fünf Regeln`, b: `
<p>Vor Arbeiten an elektrischen Anlagen gelten nach DIN VDE 0105-100 die fünf Sicherheitsregeln – in genau dieser Reihenfolge:</p>
<ol class="steps">
<li><strong>Freischalten</strong></li>
<li><strong>Gegen Wiedereinschalten sichern</strong></li>
<li><strong>Spannungsfreiheit feststellen</strong></li>
<li><strong>Erden und kurzschließen</strong></li>
<li><strong>Benachbarte, unter Spannung stehende Teile abdecken oder abschranken</strong></li>
</ol>
<p>Teste dich im <a href="#training">Training</a> mit dem Regel-Puzzle.</p>` },
{ h: `Die Regeln im Detail`, b: `
${FIG.chain([[`Freischalten`, `allpolig trennen: LS aus, Sicherungen raus. Bei Drehstrom alle drei Außenleiter.`], [`Sichern`, `Sperrelement oder Schloss, Warnschild „Nicht schalten“, Schraubsicherungen mitnehmen.`], [`Spannungsfreiheit`, `mit zweipoligem Spannungsprüfer, an der Arbeitsstelle, alle Leiter gegeneinander und gegen PE.`], [`Erden & kurzschließen`, `erst erden, dann kurzschließen. In Niederspannungsanlagen darf es entfallen, wenn keine Gefahr von Rückspeisung besteht (außer Freileitungen).`], [`Abdecken`, `benachbarte aktive Teile isolierend abdecken oder absperren.`]])}
<div class="merke"><b class="t">Prüfen – Messen – Prüfen</b>Den Spannungsprüfer direkt vor und nach dem Messen an einer bekannten Spannungsquelle testen. Ein defekter Prüfer zeigt sonst „spannungsfrei“ an.</div>` },
{ h: `Die richtigen Prüfgeräte`, b: `
${FIG.tbl([`Gerät`, `Spannungsfreiheit feststellen?`], [[`Zweipoliger Spannungsprüfer (DIN EN 61243-3)`, `Ja – das ist das richtige Werkzeug`], [`Multimeter`, `Nur bedingt, wenn dafür geeignet und richtig eingestellt`], [`Einpoliger Phasenprüfer (Schraubendreher)`, `Nein – nur Orientierung, unzuverlässig`], [`Berührungsloser Spannungsprüfer`, `Nein – nur Orientierung`]])}
<div class="warn"><b class="t">Achtung</b>Der Phasenprüfer-Schraubendreher heißt nicht ohne Grund „Lügenstift“: Isolierte Schuhe, schlechte Beleuchtung oder ein unterbrochener Neutralleiter können das Ergebnis verfälschen.</div>` },
{ h: `Wieder einschalten`, b: `
<p>Nach der Arbeit wird in <strong>umgekehrter Reihenfolge</strong> vorgegangen:</p>
<ol class="steps"><li>Werkzeug und Material entfernen, Personen aus dem Gefahrenbereich.</li><li>Abdeckungen und Abschrankungen entfernen.</li><li>Erdung und Kurzschließung aufheben (erst Kurzschluss, dann Erde).</li><li>Sperren und Schilder entfernen.</li><li>Einschalten – erst nach Absprache mit allen Beteiligten.</li></ol>
<div class="warn"><b class="t">Rückspeisung</b>Photovoltaik erzeugt bei Licht Spannung, Batteriespeicher und Notstromaggregate können ebenfalls einspeisen. Freischalten heißt: alle Quellen trennen.</div>` }
],
quiz: [
[`Wie lautet die erste Sicherheitsregel?`, [`Freischalten`, `Erden und kurzschließen`, `Abdecken`, `Spannungsfreiheit feststellen`], `Zuerst wird die Anlage freigeschaltet.`],
[`Wie lautet die dritte Sicherheitsregel?`, [`Spannungsfreiheit feststellen`, `Freischalten`, `Gegen Wiedereinschalten sichern`, `Abdecken`], `1. Freischalten, 2. Sichern, 3. Spannungsfreiheit feststellen.`],
[`Womit stellt man die Spannungsfreiheit fest?`, [`Mit einem zweipoligen Spannungsprüfer`, `Mit einem einpoligen Phasenprüfer`, `Mit dem Finger`, `Mit einem berührungslosen Prüfer`], `Zweipolig nach DIN EN 61243-3.`],
[`Warum prüft man den Spannungsprüfer vor und nach der Messung?`, [`Um einen Defekt des Prüfers auszuschließen`, `Um die Batterie zu schonen`, `Weil er sonst kalibriert werden muss`, `Damit er warm wird`], `Ein defekter Prüfer zeigt fälschlich „spannungsfrei“.`],
[`Wie schaltet man nach der Arbeit wieder ein?`, [`In umgekehrter Reihenfolge der Regeln`, `In derselben Reihenfolge`, `Beliebig`, `Erst einschalten, dann Erdung entfernen`], `Rückwärts: Abdeckung weg, Erdung weg, Sperre weg, einschalten.`],
[`Wie sichert man gegen Wiedereinschalten?`, [`Sperrelement oder Schloss, Warnschild, Sicherungen mitnehmen`, `Klebeband auf den Zähler`, `Einen Kollegen bitten aufzupassen`, `Das Licht anlassen`], `Mechanisch sperren und kennzeichnen.`],
[`Was gehört beim Freischalten eines Drehstromkreises dazu?`, [`Alle drei Außenleiter trennen (allpolig)`, `Nur L1 trennen`, `Nur den N trennen`, `Ein Schalter am Gerät reicht`], `Allpolig – sonst bleiben Leiter unter Spannung.`]
]},

{ id: `schalt`, ic: `switch`, t: `Lichtschaltungen`, s: `Aus-, Serien-, Wechsel-, Kreuz- und Stromstoßschaltung.`,
pages: [
{ h: `Ausschaltung`, b: `
<p>Die einfachste Schaltung: Ein <strong>Ausschalter</strong> schaltet eine Lampe oder Lampengruppe von einer Stelle aus.</p>
<div class="merke"><b class="t">Merke</b>Der Schalter gehört immer in den Außenleiter L – nie in den Neutralleiter. Sonst steht die ausgeschaltete Lampe trotzdem unter Spannung.</div>
<p>Vom Schalter zur Lampe geht der „geschaltete Außenleiter“ (oft Lampendraht genannt). N und PE laufen direkt zur Lampe.</p>
<p>Schalt sie selbst im <a href="#labor">Lichtschalter-Labor</a>.</p>` },
{ h: `Serienschaltung`, b: `
<p>Ein <strong>Serienschalter</strong> hat zwei Wippen in einem Gehäuse. Damit schaltet man zwei Lampen oder Lampengruppen getrennt von einer Stelle – etwa Deckenlicht und Spiegelleuchte oder zwei Kreise eines Kronleuchters.</p>
<p>Zum Schalter führt L, vom Schalter gehen zwei geschaltete Leiter zu den Lampen. Der Name hat nichts mit der Reihenschaltung zu tun.</p>` },
{ h: `Wechselschaltung`, b: `
<p>Mit zwei <strong>Wechselschaltern</strong> schaltet man eine Lampe von zwei Stellen: Flur, Treppe, Schlafzimmer mit Schalter an Tür und Bett.</p>
<ul><li>L kommt an den gemeinsamen Anschluss (Wurzel) des ersten Schalters.</li>
<li>Die beiden Wechselschalter sind über zwei <strong>korrespondierende Leiter</strong> verbunden.</li>
<li>Von der Wurzel des zweiten Schalters geht es zur Lampe.</li></ul>
<p>Die Lampe leuchtet, wenn beide Schalter auf denselben korrespondierenden Leiter zeigen. Jedes Umschalten an einer beliebigen Stelle ändert den Zustand.</p>` },
{ h: `Kreuzschaltung`, b: `
<p>Ab drei Schaltstellen kommt der <strong>Kreuzschalter</strong> dazu. Er sitzt zwischen den beiden Wechselschaltern und <strong>vertauscht die korrespondierenden Leiter</strong>.</p>
<div class="formula">n Stellen = 2 Wechsel + (n − 2) Kreuz</div>
${FIG.chain([[`3 Stellen`, `2 Wechselschalter + 1 Kreuzschalter`], [`4 Stellen`, `2 Wechselschalter + 2 Kreuzschalter`], [`5 Stellen`, `2 Wechselschalter + 3 Kreuzschalter`]])}
<p>Der Leitungsaufwand wächst mit jeder Stelle. Bei vielen Schaltstellen ist die Stromstoßschaltung meist die bessere Wahl.</p>` },
{ h: `Stromstoß, Zeit & Co.`, b: `
<ul><li><strong>Stromstoßschaltung</strong>: Beliebig viele <strong>Taster parallel</strong> geben Impulse an einen Stromstoßschalter (Fernschalter) im Verteiler. Jeder Impuls schaltet um: an, aus, an … Wenig Leitungsaufwand, beliebig erweiterbar.</li>
<li><strong>Treppenlicht-Zeitschalter</strong>: Taster starten eine Zeit, danach geht das Licht automatisch aus.</li>
<li><strong>Dimmer</strong>: Phasenanschnitt oder Phasenabschnitt. LED-Leuchtmittel brauchen einen passenden, LED-geeigneten Dimmer.</li>
<li><strong>Bewegungs- und Präsenzmelder</strong>: schalten nach Bewegung bzw. Anwesenheit und Helligkeit.</li>
<li><strong>Gebäudesystemtechnik</strong>: KNX oder Funksysteme trennen Steuern und Schalten.</li></ul>` }
],
quiz: [
[`Eine Lampe soll von zwei Stellen geschaltet werden. Welche Schaltung?`, [`Wechselschaltung`, `Ausschaltung`, `Serienschaltung`, `Kreuzschaltung mit drei Kreuzschaltern`], `Zwei Wechselschalter, zwei korrespondierende Leiter.`],
[`Was braucht man klassisch für 4 Schaltstellen?`, [`2 Wechselschalter + 2 Kreuzschalter`, `4 Kreuzschalter`, `4 Wechselschalter`, `1 Wechselschalter + 3 Kreuzschalter`], `n − 2 Kreuzschalter zwischen zwei Wechselschaltern.`],
[`In welchen Leiter gehört der Lichtschalter?`, [`In den Außenleiter L`, `In den Neutralleiter N`, `In den Schutzleiter PE`, `Das ist egal`], `Sonst bleibt die Lampe auch ausgeschaltet unter Spannung.`],
[`Wofür ist ein Serienschalter?`, [`Zwei Lampengruppen getrennt von einer Stelle schalten`, `Eine Lampe von zwei Stellen schalten`, `Licht dimmen`, `Licht nach Zeit ausschalten`], `Zwei Wippen in einem Gehäuse.`],
[`Wie werden die Taster einer Stromstoßschaltung geschaltet?`, [`Parallel`, `In Reihe`, `Über Kreuz`, `Gar nicht verbunden`], `Jeder Taster kann unabhängig einen Impuls geben.`],
[`Was macht ein Kreuzschalter?`, [`Er vertauscht die korrespondierenden Leiter`, `Er schaltet den Neutralleiter`, `Er dimmt die Lampe`, `Er verbindet L und N`], `Gerade durch oder über Kreuz.`],
[`Wie heißen die Leiter zwischen zwei Wechselschaltern?`, [`Korrespondierende Leiter`, `Schutzleiter`, `Neutralleiter`, `Steuerleiter`], `Sie „korrespondieren“ zwischen den Schaltern.`]
]},

{ id: `messen`, ic: `meter`, t: `Messen & Prüfen`, s: `Multimeter richtig nutzen, CAT, Erstprüfung und typische Messwerte.`,
pages: [
{ h: `Spannung, Strom, Widerstand messen`, b: `
${FIG.chain([[`Spannung`, `parallel zum Messobjekt messen`], [`Strom`, `in Reihe – Kreis auftrennen – oder mit Stromzange`], [`Widerstand / Durchgang`, `nur im spannungsfreien Zustand`]])}
<ul><li>Vor der Messung Messart (AC/DC) und Bereich wählen.</li>
<li>Die Stromzange umschließt nur <strong>einen</strong> Leiter. Um die ganze Leitung gelegt (L und N) heben sich die Ströme auf: Anzeige ≈ 0 A.</li>
<li>Ein Voltmeter ist sehr hochohmig, ein Amperemeter sehr niederohmig.</li></ul>
<div class="warn"><b class="t">Klassiker</b>Messleitung noch in der Strombuchse und dann an die Steckdose: Das ist ein Kurzschluss über das Messgerät. Vor jeder Spannungsmessung Buchsen prüfen.</div>` },
{ h: `Messkategorien CAT`, b: `
${FIG.chain([[`CAT II`, `Geräte an der Steckdose`], [`CAT III`, `Gebäudeinstallation, Verteiler, fest angeschlossene Geräte`], [`CAT IV`, `Hausanschluss, Zähler, Quelle der Installation`]])}
<p>Je näher an der Einspeisung, desto energiereicher sind mögliche Überspannungen. Ein Messgerät mit „CAT III 600 V“ ist für Messungen im Verteiler geeignet, aber nicht am Hausanschluss.</p>
<p>Messleitungen mit Schutzkappen verwenden, nur wenige Millimeter Metall frei.</p>` },
{ h: `Erstprüfung nach DIN VDE 0100-600`, b: `
<p>Bevor eine neue oder geänderte Anlage in Betrieb geht, wird sie geprüft:</p>
${FIG.chain([[`Besichtigen`, `richtige Auswahl, Beschriftung, Schäden, Leitungsführung`], [`Erproben`, `Funktion von RCD, Schaltern, Not-Aus`], [`Messen`, `Werte mit Prüfgerät nach DIN VDE 0413`]])}
<ul><li>Durchgängigkeit von Schutzleiter und Potentialausgleich (niederohmig)</li>
<li>Isolationswiderstand: Prüfspannung <strong>500 V DC</strong>, Grenzwert <strong>≥ 1 MΩ</strong> (Stromkreise bis 500 V)</li>
<li>Schleifenimpedanz bzw. Kurzschlussstrom (Abschaltbedingung)</li>
<li>RCD: Auslösestrom, Auslösezeit, Berührungsspannung</li>
<li>Erdungswiderstand, Drehfeld, Spannungsfall</li></ul>
<p>Alles wird protokolliert. Wiederholungsprüfungen regelt DIN VDE 0105-100, ortsveränderliche Geräte DIN VDE 0701-0702 (DGUV Vorschrift 3).</p>` },
{ h: `Typische Messwerte an der Steckdose`, b: `
${FIG.tbl([`Messung`, `normal`, `wenn nicht …`], [[`L – N`, `ca. 230 V (207–253 V)`, `0 V: L oder N unterbrochen`], [`L – PE`, `ca. 230 V`, `0 V bei L–N ok: PE unterbrochen`], [`N – PE`, `nahe 0 V`, `mehrere Volt: hohe Last oder schlechte N-Verbindung`], [`L1 – L2 (Drehstrom)`, `ca. 400 V`, `230 V: Phase fehlt oder falsch gemessen`]])}
<div class="tip"><b class="t">Fehlersuche-Beispiel</b>L–PE zeigt 230 V, L–N zeigt 0 V. Der Außenleiter ist also da – der <strong>Neutralleiter ist unterbrochen</strong>. Typisch: lose Klemme in einer Abzweigdose.</div>` }
],
quiz: [
[`Wie misst man Spannung?`, [`Parallel zum Messobjekt`, `In Reihe zum Verbraucher`, `Nur mit Stromzange`, `Im spannungsfreien Zustand`], `Das Voltmeter liegt an den zwei Punkten, zwischen denen die Spannung anliegt.`],
[`Wie misst man Strom mit einem Multimeter?`, [`In Reihe, der Kreis wird aufgetrennt`, `Parallel zum Verbraucher`, `Zwischen L und PE`, `Im spannungsfreien Zustand`], `Der Strom muss durch das Messgerät fließen. Alternative: Stromzange.`],
[`Eine Stromzange wird um eine ganze Leitung (L und N) gelegt. Was zeigt sie?`, [`Etwa 0 A`, `Den doppelten Strom`, `230 V`, `Eine Fehlermeldung`], `Hin- und Rückstrom heben sich im Zangenkern auf.`],
[`Mit welcher Prüfspannung misst man den Isolationswiderstand in 230/400-V-Anlagen?`, [`500 V DC`, `230 V AC`, `12 V DC`, `10 kV AC`], `Grenzwert dabei: mindestens 1 MΩ.`],
[`Welcher Isolationswiderstand ist mindestens gefordert (Stromkreise bis 500 V)?`, [`1 MΩ`, `1 Ω`, `1 kΩ`, `0,1 Ω`], `≥ 1 MΩ bei 500 V Prüfspannung.`],
[`Welche Messkategorie gilt am Hausanschluss?`, [`CAT IV`, `CAT II`, `CAT I`, `CAT III`], `CAT IV: Quelle der Installation.`],
[`Steckdose: L–PE 230 V, L–N 0 V. Wahrscheinlichste Ursache?`, [`Neutralleiter unterbrochen`, `Alles in Ordnung`, `Schutzleiter fehlt`, `Überspannung`], `L ist da, aber der Rückweg über N fehlt.`],
[`Widerstand und Durchgang misst man …`, [`nur im spannungsfreien Zustand`, `am besten unter Spannung`, `parallel zur Steckdose`, `mit der Stromzange`], `Fremdspannung verfälscht die Messung und kann das Gerät beschädigen.`]
]},

{ id: `bauteile`, ic: `chip`, t: `Bauteile kurz erklärt`, s: `Widerstand, Kondensator, Spule, Trafo, Diode, LED, Relais.`,
pages: [
{ h: `Widerstand & Farbcode`, b: `
<p>Neben festen Widerständen gibt es veränderliche: <strong>Potentiometer</strong> (von Hand), <strong>NTC</strong> (Widerstand sinkt mit Wärme), <strong>PTC</strong> (steigt mit Wärme), <strong>LDR</strong> (sinkt mit Licht).</p>
<p>Bei bedrahteten Widerständen zeigt ein Farbcode den Wert. Vier Ringe: 1. Ziffer, 2. Ziffer, Multiplikator, Toleranz.</p>
${FIG.tbl([`Farbe`, `Ziffer`, `Multiplikator`], [[`schwarz`, `0`, `× 1`], [`braun`, `1`, `× 10`], [`rot`, `2`, `× 100`], [`orange`, `3`, `× 1 k`], [`gelb`, `4`, `× 10 k`], [`grün`, `5`, `× 100 k`], [`blau`, `6`, `× 1 M`], [`violett`, `7`, `–`], [`grau`, `8`, `–`], [`weiß`, `9`, `–`], [`gold`, `–`, `× 0,1 · Toleranz 5 %`], [`silber`, `–`, `× 0,01 · Toleranz 10 %`]])}
<div class="tip"><b class="t">Beispiel</b>gelb – violett – rot – gold = 4, 7, × 100 = <strong>4,7 kΩ ± 5 %</strong>.</div>
<p>Üben im <a href="#training">Farbcode-Trainer</a>.</p>` },
{ h: `Kondensator`, b: `
<p>Ein Kondensator speichert Ladung im elektrischen Feld zwischen zwei Platten. Kapazität C in Farad (meist µF, nF, pF).</p>
<div class="formula">Q = C · U</div>
<ul><li>An <strong>Gleichspannung</strong> lädt er sich auf und sperrt dann.</li>
<li>Bei <strong>Wechselspannung</strong> lädt er sich ständig um und lässt Strom durch. Sein Blindwiderstand: X<sub>C</sub> = 1 / (2π · f · C).</li></ul>
<p>Einsatz: Glättung in Netzteilen, Anlauf- und Betriebskondensator bei Einphasenmotoren, Entstörung, Blindleistungskompensation.</p>
<div class="warn"><b class="t">Achtung</b>Große Kondensatoren können nach dem Abschalten noch gefährlich geladen sein. Vor dem Anfassen entladen bzw. Entladezeit abwarten.</div>` },
{ h: `Spule & Transformator`, b: `
<p>Eine Spule speichert Energie im <strong>Magnetfeld</strong>. Induktivität L in Henry (H). Ändert sich der Strom, induziert sie eine Gegenspannung.</p>
<p>Beim Abschalten einer Spule (Relais, Schütz, Motor) entsteht eine hohe Spannungsspitze. In Elektronikschaltungen fängt eine <strong>Freilaufdiode</strong> sie ab.</p>
<h3>Transformator</h3>
<p>Zwei Spulen auf einem Eisenkern. Die Spannungen verhalten sich wie die Windungszahlen:</p>
<div class="formula">U₁ / U₂ = N₁ / N₂</div>
<p>Beispiel Klingeltrafo 230 V → 12 V: Windungsverhältnis etwa 19 : 1. Trafos funktionieren nur mit Wechselspannung – Gleichspannung erzeugt kein sich änderndes Magnetfeld.</p>` },
{ h: `Diode & LED`, b: `
<p>Eine <strong>Diode</strong> lässt Strom nur in eine Richtung durch: von der Anode zur Kathode (Durchlassrichtung). Bei Silizium fallen dabei etwa 0,7 V ab. Vier Dioden als Brückengleichrichter machen aus Wechsel- pulsierende Gleichspannung.</p>
<p>Eine <strong>LED</strong> ist eine Leuchtdiode. Ihre Durchlassspannung hängt von der Farbe ab: rot etwa 2 V, blau und weiß etwa 3 V. Der Strom muss begrenzt werden – sonst brennt sie durch.</p>
<div class="formula">R<sub>V</sub> = (U − U<sub>LED</sub>) / I</div>
<div class="tip"><b class="t">Beispiel</b>12 V, weiße LED (3 V), 20 mA:<br>R = 9 V / 0,02 A = 450 Ω → nächster Normwert <strong>470 Ω</strong>.</div>
<p>Die Kathode erkennt man am kürzeren Bein und an der abgeflachten Gehäuseseite.</p>` },
{ h: `Relais, Schütz & Transistor`, b: `
<p><strong>Relais</strong> und <strong>Schütz</strong> sind elektromagnetisch betätigte Schalter: Ein kleiner Steuerstrom durch die Spule schaltet einen großen Laststrom. Schütze sind für hohe Leistungen und Drehstrom gebaut – etwa für Motoren, Heizungen oder Wärmepumpen.</p>
<p>Ein <strong>Transistor</strong> schaltet oder verstärkt elektronisch, ohne Mechanik: Ein kleiner Steuerstrom (oder eine Steuerspannung) steuert einen großen Strom. Er ist die Basis jeder Digitaltechnik.</p>
${FIG.chain([[`Relais`, `kleine Lasten, Steuerungen`], [`Schütz`, `große Lasten, Motoren, Drehstrom`], [`Halbleiterrelais / Transistor`, `verschleißfrei, schnell, geräuschlos`]])}` }
],
quiz: [
[`Welchen Wert hat braun – schwarz – rot – gold?`, [`1 kΩ ± 5 %`, `102 Ω`, `10 kΩ`, `120 Ω`], `1, 0, × 100 = 1000 Ω.`],
[`In welcher Einheit wird die Kapazität angegeben?`, [`Farad`, `Henry`, `Ohm`, `Tesla`], `Henry ist die Einheit der Induktivität.`],
[`Ein Trafo hat N₁ = 1000 und N₂ = 50 Windungen, U₁ = 230 V. U₂?`, [`11,5 V`, `4600 V`, `50 V`, `23 V`], `230 V · 50/1000 = 11,5 V.`],
[`Wie leitet eine Diode?`, [`Nur in Durchlassrichtung`, `In beide Richtungen gleich`, `Gar nicht`, `Nur bei Wechselstrom`], `Anode → Kathode.`],
[`Vorwiderstand: 5 V, rote LED 2 V, 20 mA?`, [`150 Ω`, `250 Ω`, `100 Ω`, `15 Ω`], `(5 − 2) V / 0,02 A = 150 Ω.`],
[`Was macht ein Kondensator an Gleichspannung, wenn er geladen ist?`, [`Er sperrt, es fließt kein Strom mehr`, `Er leitet ideal`, `Er erzeugt Wechselspannung`, `Er entlädt sich sofort`], `Nach dem Aufladen fließt kein Gleichstrom mehr.`],
[`Was ist ein Schütz?`, [`Ein elektromagnetisch betätigter Schalter für große Leistungen`, `Eine Sicherung`, `Ein Messgerät`, `Ein Kondensator`], `Kleine Steuerspannung, große Last.`],
[`Wozu dient eine Freilaufdiode an einer Relaisspule?`, [`Sie baut die Spannungsspitze beim Abschalten ab`, `Sie lässt das Relais schneller schalten`, `Sie zeigt den Zustand an`, `Sie spart Strom`], `Die Spule induziert beim Abschalten eine hohe Gegenspannung.`]
]}
];

const BLITZ = [
[`Ein FI-Schutzschalter schützt die Leitung vor Überlast.`, false, `Das macht der LS-Schalter. Der FI erkennt Fehlerströme.`],
[`In der Parallelschaltung liegt an allen Verbrauchern dieselbe Spannung.`, true, `Alle Zweige hängen an denselben zwei Punkten.`],
[`Der Schutzleiter ist blau.`, false, `Grün-gelb. Blau ist der Neutralleiter.`],
[`Zwischen zwei Außenleitern liegen 400 V.`, true, `230 V · √3 ≈ 400 V.`],
[`Der Gesamtwiderstand einer Reihenschaltung ist kleiner als der kleinste Einzelwiderstand.`, false, `Das gilt für die Parallelschaltung.`],
[`B16 bedeutet Charakteristik B, Nennstrom 16 A.`, true, `Genau so.`],
[`Ein einpoliger Phasenprüfer reicht zum Feststellen der Spannungsfreiheit.`, false, `Dafür braucht es einen zweipoligen Spannungsprüfer.`],
[`Die Netzfrequenz in Deutschland beträgt 50 Hz.`, true, `Europa: 50 Hz.`],
[`P = U · I`, true, `Leistung = Spannung · Strom.`],
[`1 kWh sind 1000 Wh.`, true, `Kilo = 1000.`],
[`Ein RCD mit 30 mA dient dem Personenschutz.`, true, `300 mA wäre Brandschutz.`],
[`Der Lichtschalter gehört in den Neutralleiter.`, false, `Immer in den Außenleiter L.`],
[`Für 3 Schaltstellen braucht man 2 Wechselschalter und 1 Kreuzschalter.`, true, `n − 2 Kreuzschalter.`],
[`Geräte der Schutzklasse II haben einen Schutzleiter.`, false, `Schutzklasse II ist schutzisoliert, ohne PE.`],
[`IP67-Geräte dürfen zeitweilig untergetaucht werden.`, true, `Die 7 steht für zeitweiliges Untertauchen.`],
[`Widerstände misst man unter Spannung.`, false, `Nur im spannungsfreien Zustand.`],
[`Strom misst man in Reihe zum Verbraucher.`, true, `Oder berührungslos mit der Stromzange.`],
[`Der Scheitelwert von 230 V Wechselspannung liegt bei etwa 325 V.`, true, `230 · √2 ≈ 325.`],
[`Charakteristik C löst magnetisch bei kleineren Strömen aus als B.`, false, `C: 5–10 × In, B: 3–5 × In.`],
[`Ein größerer Querschnitt verringert den Spannungsfall.`, true, `ΔU ist umgekehrt proportional zu A.`],
[`Leitungswasser ist ein guter Isolator.`, false, `Durch gelöste Salze leitet es.`],
[`Die erste Sicherheitsregel lautet „Erden und kurzschließen“.`, false, `Die erste lautet „Freischalten“.`],
[`Bei symmetrischer Drehstromlast ist der Neutralleiter stromlos.`, true, `Die Ströme heben sich auf.`],
[`Eine 16-A-Neozed-Patrone ist grau gekennzeichnet.`, true, `10 A rot, 16 A grau, 20 A blau.`],
[`Ein Kondensator kann nach dem Abschalten noch geladen sein.`, true, `Deshalb vorher entladen.`],
[`Ein FI löst aus, wenn man L und N gleichzeitig berührt und isoliert steht.`, false, `Keine Differenz – kein Auslösen.`],
[`Nach der Aufteilung des PEN dürfen N und PE wieder verbunden werden.`, false, `Nie wieder verbinden.`],
[`Der Isolationswiderstand sollte mindestens 1 MΩ betragen.`, true, `Bei 500 V Prüfspannung.`],
[`Eine LED braucht eine Strombegrenzung, z. B. einen Vorwiderstand.`, true, `Sonst steigt der Strom unkontrolliert.`],
[`Ein Transformator funktioniert auch mit Gleichspannung.`, false, `Nur sich ändernde Magnetfelder induzieren Spannung.`],
[`Steckdosen im Bad dürfen in Bereich 1 sitzen.`, false, `Nur außerhalb der Bereiche 0, 1 und 2.`],
[`Doppelte Spannung am gleichen Widerstand ergibt doppelte Leistung.`, false, `Vierfache: P = U²/R.`],
[`Elektronen fließen in der Leitung fast mit Lichtgeschwindigkeit.`, false, `Sie driften sehr langsam, nur das Feld ist schnell.`],
[`Was in einen Knoten hineinfließt, fließt auch wieder heraus.`, true, `Knotenregel nach Kirchhoff.`],
[`Ab etwa 10 mA kann man einen umfassten Leiter oft nicht mehr loslassen.`, true, `Loslassschwelle.`],
[`Der Hausanschlusskasten gehört in der Regel dem Kunden.`, false, `Er gehört dem Netzbetreiber.`],
[`Rechtsdrehfeld bedeutet die Phasenfolge L1–L2–L3.`, true, `Standard für Drehstromsteckdosen und Motoren.`],
[`Schutzkleinspannung darf 230 V betragen.`, false, `Höchstens 50 V AC oder 120 V DC.`],
[`Ein Stromstoßschalter wird mit Tastern betätigt.`, true, `Jeder Impuls schaltet um.`],
[`Der Brandschutzschalter heißt AFDD.`, true, `Arc Fault Detection Device.`],
[`Die Wechselschaltung hat zwei korrespondierende Leiter.`, true, `Zwischen den beiden Wechselschaltern.`],
[`Ein LS-Schalter schützt Menschen zuverlässig vor Stromschlag.`, false, `Er schützt die Leitung. Personenschutz: RCD.`],
[`Kupfer leitet besser als Aluminium.`, true, `κ Cu = 56, Al = 35.`],
[`Ein Multimeter mit CAT II ist für Messungen am Hausanschluss geeignet.`, false, `Dafür braucht es CAT IV.`]
];

const RULES = [`Freischalten`, `Gegen Wiedereinschalten sichern`, `Spannungsfreiheit feststellen`, `Erden und kurzschließen`, `Benachbarte, unter Spannung stehende Teile abdecken oder abschranken`];

const FORMULAS = [
{ t: `Grundlagen`, r: [[`U = R · I`, `Ohmsches Gesetz`], [`I = U / R`, `Strom`], [`R = U / I`, `Widerstand`], [`R = l / (κ · A)`, `Leiterwiderstand`], [`G = 1 / R`, `Leitwert in Siemens`], [`Q = I · t`, `Ladung in As`]] },
{ t: `Leistung & Arbeit`, r: [[`P = U · I`, `Leistung`], [`P = I² · R`, `wenn I und R bekannt`], [`P = U² / R`, `wenn U und R bekannt`], [`W = P · t`, `Arbeit, Energie`], [`η = P<sub>ab</sub> / P<sub>zu</sub>`, `Wirkungsgrad`], [`Kosten = W · Preis`, `kWh mal €/kWh`]] },
{ t: `Reihenschaltung`, r: [[`I = I₁ = I₂`, `Strom überall gleich`], [`U = U₁ + U₂`, `Maschenregel`], [`R = R₁ + R₂`, `Widerstände addieren`], [`U₁ / U₂ = R₁ / R₂`, `Spannungsteiler`]] },
{ t: `Parallelschaltung`, r: [[`U = U₁ = U₂`, `Spannung überall gleich`], [`I = I₁ + I₂`, `Knotenregel`], [`1/R = 1/R₁ + 1/R₂`, `Kehrwerte addieren`], [`R = R₁R₂ / (R₁+R₂)`, `zwei Widerstände`], [`R = R₁ / n`, `n gleiche Widerstände`]] },
{ t: `Wechsel- & Drehstrom`, r: [[`f = 1 / T`, `Frequenz`], [`û = U · √2`, `Scheitelwert`], [`U<sub>LL</sub> = √3 · U<sub>LN</sub>`, `400 V = √3 · 230 V`], [`P = U · I · cos φ`, `Wechselstrom`], [`P = √3 · U · I · cos φ`, `Drehstrom`], [`S = U · I`, `Scheinleistung in VA`]] },
{ t: `Leitung & Schutz`, r: [[`ΔU = 2·l·I·cos φ / (κ·A)`, `Spannungsfall 1~`], [`ΔU = √3·l·I·cos φ / (κ·A)`, `Spannungsfall 3~`], [`I<sub>b</sub> ≤ I<sub>n</sub> ≤ I<sub>z</sub>`, `Auswahl Überstromschutz`], [`Z<sub>s</sub> ≤ U<sub>0</sub> / I<sub>a</sub>`, `Abschaltbedingung`], [`I<sub>a</sub> = 5 · I<sub>n</sub>`, `B-Charakteristik (C: 10, D: 20)`]] },
{ t: `Bauteile`, r: [[`Q = C · U`, `Kondensator`], [`X<sub>C</sub> = 1 / (2π f C)`, `kapazitiver Blindwiderstand`], [`X<sub>L</sub> = 2π f L`, `induktiver Blindwiderstand`], [`U₁ / U₂ = N₁ / N₂`, `Transformator`], [`R<sub>V</sub> = (U − U<sub>LED</sub>) / I`, `LED-Vorwiderstand`]] },
{ t: `Wichtige Werte`, r: [[`230 / 400 V`, `Netzspannung`], [`50 Hz`, `Netzfrequenz`], [`κ<sub>Cu</sub> = 56`, `m/(Ω·mm²), Aluminium 35`], [`30 mA`, `RCD Personenschutz`], [`50 V AC / 120 V DC`, `zulässige Berührungsspannung`], [`≥ 1 MΩ`, `Isolationswiderstand bei 500 V`], [`3 %`, `empfohlener max. Spannungsfall`]] }
];
