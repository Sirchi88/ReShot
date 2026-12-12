# ReShot

Vorher-Foto laden, exakt aus demselben Blickwinkel neu fotografieren, vergleichen und sichern.
Web-App (PWA) für das iPhone – kein App Store, kein Build-Schritt.

## Ablauf
1. **Vorher-Foto wählen** (z. B. Rohbau).
2. **Ausrichten:** Kamera mit halbtransparentem Vorher-Foto darüber.
   - Transparenzregler, „Halten“ zeigt das Vorher-Foto kurz voll an
   - **Kanten**: nur die Umrisse des Vorher-Fotos (Wände, Fenster, Ecken)
   - **Raster**, **Waage** (Neigung/Kippung über Bewegungssensor)
   - Objektivwechsel (0,5× / 1× / Tele), falls verfügbar
   - Alternativ Nachher-Foto aus der **Mediathek**
3. **Vergleichen:** Schieber, Überblenden, Nebeneinander, Untereinander, Blinken.
   **Feinjustieren**: Nachher-Foto verschieben, zoomen, drehen bis es deckungsgleich ist.
4. **Sichern:** nur Nachher-Foto, Vorher + Nachher, Vergleichsbild oder Video
   (Schieber / Überblenden / Blinken – schnell, mittel, langsam).

## Auf dem iPhone nutzen
Die Kamera funktioniert nur über **HTTPS**. Am einfachsten über GitHub Pages
(Repo → Settings → Pages → „Deploy from a branch“ → Branch wählen, Ordner `/`).
Dann die Seite in Safari öffnen → Teilen → **Zum Home-Bildschirm**.

## Lokal testen
```
python3 -m http.server 8000
```
→ http://localhost:8000 (localhost gilt als sicher, Kamera geht).

## Struktur
- `index.html`, `css/style.css`
- `js/app.js` – Bildschirme, Kamera, Gesten, Export
- `js/imaging.js` – Laden, Zuschnitt, Kantenerkennung
- `js/render.js` – Zeichnen aller Effekte (Vorschau = Export)
- `js/video.js` – Video-Aufnahme per MediaRecorder
- `sw.js`, `manifest.webmanifest` – Offline & Home-Bildschirm
- `icons/` – Logo (SVG) und App-Icons

## Design
Farben: Pistazie `#C0D69B`, Tinte `#111111`, Himbeerpink `#E0245E`.
Große, fette Headlines, kleine gesperrte Großbuchstaben-Labels, Pillen-Buttons in Pink.
