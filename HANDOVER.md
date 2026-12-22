# Haus Nr. 7 — Gedächtnisdatei / Übergabe

Stand: 22. Dezember 2026

Diese Datei ist die zentrale Übergabe. Sie liegt absichtlich im Repo-Root
(außerhalb von `spiel/`), damit sie auf jedem Rechner über GitHub verfügbar
ist: https://github.com/kajoty/haus7/blob/main/HANDOVER.md

## 1. Wo was liegt

| Pfad | Inhalt |
| --- | --- |
| `spiel/index.html` | Küche 1980, Einzeldatei, LucasArts-Verbleiste, Pastell-Look |
| `spiel/data.js` | Daten der modularen Fassung: Epochen, Figuren, Gegenstände, Räume, Start |
| `spiel/game.js` | Spiellogik der modularen Fassung (drei Zeiten) |
| `spiel/game.html` | Modulare Fassung mit 1900 / 1980 / 2001 |
| `spiel/figuren.js` | Gemeinsame Figurenfabrik (Bruno, Ottilie, W1SCH) |
| `spiel/galerie.html` | Figurengalerie auf Podesten |
| `Haus Nr. 7 – Spieldokument.md` | Design (nicht im Repo, `.gitignore`) |
| `HANDOVER.md` | Diese Datei |

Getrackt wird nur `spiel/` + `.gitignore` + `HANDOVER.md` + Root-`index.html`.
GitHub Pages: https://kajoty.github.io/haus7/ (leitet auf `spiel/index.html` weiter)
und https://kajoty.github.io/haus7/spiel/

## 2. Stand

**Fertig**
- Küche 1980 mit Verbleiste (Gehe zu, Schau an, Nimm, Benutze, Öffne, Rede mit, Gib),
  Satzzeile, Inventar, Kollision (`HIND`-Rechtecke + `blocked()`), A*-Wegfindung
  (`GRID=.15`, `findPath`), Figuren-Lauf.
- Drei Zeiten in der modularen Fassung: 1900 Stube, 1980 Küche, 2001 Museum.
  Figurenwechsel über das Aufzug-Panel, Aufzugsfach mit Ankunftslieferungen.
- Figuren: Bruno (Kittel, wirre Haare, Brille, Gelenke), Ottilie (Kleid, Schürze,
  Brille, Knoten), W1SCH (Retro-Putzroboter um 2001: beige Scheibe, LCD, Taster,
  Sonar). Gelenk-Regel: +z = vorn, Ellbogen beugt nach vorn mit `rotation.x` negativ
  (Grundhaltung -0.3), Gelenkring als Scharnier (`rotation.z=1.5708`).
- Zwei Walkie-Talkies: A bleibt bei Bruno, B reist zu W1SCH (Küchen-Fassung).
- Pastell-/Over-the-Hill-Look in allen drei Seiten: volle Auflösung, Antialiasing,
  weiche Schatten, warmer Dunst, Pastellpalette, Quicksand-Schrift, zarte warme
  Umrisse (`EDGE`, opacity .28). Material: `MeshPhongMaterial` mit `flatShading`,
  `shininess:0` (nicht Lambert — r128 warnt sonst).

**Offen / noch alt**
- Kommunikationsmodell aus dem Drehbuch ist noch nicht im Code:
  - Wurmloch = Speisenaufzug, nur Materie, 1900 <-> 2001.
  - Funk nur 1980 <-> 2001, live, nur Stimme (keine Daten), braucht Strom an beiden Enden.
  - Ottilie hat keinen Live-Kanal; W1SCH ist Vermittler beider Kanäle.
  - Die Küchen-Fassung hat noch zwei Walkie-Talkies und Versand von B.
- Akte 1–4, Finale, Gärten, Ton, Speicherstand fehlen.
- W1SCH-Zeit: im Code/Spiędokument jetzt 2001 (Bruno 1980, Ottilie 1900).
- `spiel/game.js` (drei Zeiten) nutzt noch die einfache Ein-Klick-Bedienung
  (`spot(..., fn)` / `liftClick`). Die Verbsteuerung gibt es nur in `spiel/index.html`.

## 3. Arbeitsweise / Werkzeuge

- Testserver: `cd /home/user/docker/Haus7/spiel && python3 -m http.server 8087`
  → http://localhost:8087/index.html, /game.html, /galerie.html
- Browser-Cache: `figuren.js` wird mit `?v=N` geladen. Version bei jeder Änderung erhöhen.
  Seiten ggf. mit `?nocache=<ts>` laden.
- Screenshots im Browser-Werkzeug (nicht `page.screenshot`).
- Git: `git -c core.pager=cat log --oneline -1`; Push mit `git push -q origin main`.
- Keine Sonderzeichen-/Umlaut-Sperre, aber in Commits meist ASCII.

## 4. Nächste Schritte (Vorschlag)

1. Kommunikationsmodell (`COMMS`) in `data.js`, Prüfungen in `game.js`.
2. Ein-Walkie-Talkie-Aufbau in `index.html` (Funk am Aufzug, Knacken als erster Kontakt).
3. Akte 1–4 und Finale nach Spieldokument.
4. Gärten 1900/1980, Museum 2001 ausbauen.
5. Ton und Speicherstand.
