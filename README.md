# Haus Nr. 7

Ein Lowpoly-Point-and-Click im Browser. Ein Haus, drei Zeiten, drei Figuren.

Brunos Supertoaster reißt ein Zeitloch in den Speisenaufzug, und ein Brief aus
einer fernen Zukunft warnt, dass das Haus bei der nächsten Zündung abbrennt.
Der Blitz muss passieren, aber der Baum neben dem Haus soll ihn ableiten.

Im Browser spielbar, alles läuft in Three.js ohne Build-Schritt.

## Spielen

`spiel/index.html` im Browser öffnen. Oder lokal mit einem kleinen Server:

```sh
cd spiel
python3 -m http.server 8087
# dann http://localhost:8087/index.html
```

## Inhalt des Ordners

| Datei | Zweck |
| --- | --- |
| `Haus Nr. 7 – Spieldokument.md` | Design: Figuren, Regeln, Rätselablauf, Flags, Fahrplan |
| `spiel/index.html` | Spiel: Küche (1985) im 80er-Look, Einzeldatei |
| `spiel/data.js` | Daten für die modulare Fassung: Epochen, Figuren, Gegenstände, Räume |
| `spiel/game.js` | Spiellogik der modularen Fassung |
| `spiel/game.html` | Modulare Fassung mit drei Zeiten (1900, 2026, 2200) |

## Stand

- Akt 0 (Kontakt) ist spielbar: Toaster auslösen, Brief einsammeln und
  abschreiben, über den Speisenaufzug durch die Zeit schicken, Figurenwechsel.
- Die Küche ist als Diorama im 80er-Look gebaut: grobe Pixel, wenige Farbstufen
  mit Dithering, dunkle Polygonkanten, Scanlines und flackerndes Licht.
- Stube und Museum sowie die Akte 1 bis 4 mit Finale sind noch offen.

## Technik

- Three.js r128, isometrische Orthokamera, Klick-Erkennung per Raycasting.
- Flache Schattierung, eigene Palette je Epoche.
- Räume, Gegenstände, Dialoge und Flags als Datenlisten getrennt vom Code.
