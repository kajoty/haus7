# Haus Nr. 7 – Spieldokument

Stand: 22. Dezember 2026

## Idee

Ein Lowpoly-Point-and-Click im Browser. Ein Haus, drei Zeiten, drei Figuren. Brunos Supertoaster reißt ein Zeitloch in den Speisenaufzug, und ein Brief aus 2200 warnt, dass das Haus bei der nächsten Zündung abbrennt. Der Blitz muss passieren, aber der Baum neben dem Haus soll ihn ableiten.

## Figuren

- **Bruno (2026):** chaotischer, pleiter Erfinder.
- **Ottilie (1900):** seine Urgroßmutter, heimliche Erfinderin.
- **W1SCH (2200):** arbeitsloser Putzroboter in einer Welt ohne Schmutz. Er hat den Brief selbst geschrieben, um ein Abenteuer zu erleben.
- **Kessler (1900):** Uhrmacher und Feuerwehrmann, der die Skizze für Brandstiftung hält.

## Regeln

- Figurenwechsel jederzeit über das Aufzug-Panel.
- Alles, was ins Aufzugsfach passt, kann durch die Zeit reisen. Figuren nicht.
- Jede Figur hat ein eigenes Inventar.
- Keine Sackgassen, kein Tod, kein Zeitlimit.

## Schauplätze

| Zeit | Orte | Stimmung |
| --- | --- | --- |
| 1900 | Stube, Garten | golden, Kerzenlicht |
| 2026 | Küche, Garten | Mondlicht und warme Lampe |
| 2200 | Museum | weiß, steril, Neon |

## Rätselablauf

### Akt 0: Kontakt

1. Bruno zieht den Toasterhebel, der Brief fällt heraus.
2. Er schickt Brief und Babyfon A nach 2200. W1SCH meldet sich.
3. Er schreibt den Brief auf seinem Notizblock ab und schickt Abschrift und Babyfon B nach 1900. Ottilie hält es für einen Hausgeist.

### Akt 1: Der Bauplan

4. W1SCH öffnet die Vitrine nur, wenn er danach bei Bruno putzen darf.
5. Er schickt die halb verbrannte Skizze „Blitzfänger“ nach 1900.

### Akt 2: Kessler

6. Kessler stört Ottilie. Er hat eine Rolle Kupferdraht dabei und will sehen, dass Metall „lebendig“ werden kann.
7. Ottilie holt den Kompass aus der Kommode, die Batterie aus dem Babyfon und ein Drahtstück aus ihrer kaputten Türklingel.
8. Mit dem Prüfaufbau an Kesslers Taschenuhr zuckt die Kompassnadel. Er eilt davon und lässt die Rolle liegen.
9. Ottilie steckt die Batterie zurück, zeichnet den Bauplan zu Ende und schickt die Rolle nach 2026.

### Akt 3: Der Baum

10. W1SCH schickt den Museumsapfel nach 1900.
11. Ottilie pflanzt den Kern, der Hund gräbt ihn aus.
12. Bruno schickt das Gummihuhn. Der Hund ist abgelenkt, Ottilie pflanzt neu.
13. In 2026 steht ein großer Apfelbaum.

### Akt 4: Draht und Erdung

14. Bruno klettert in den Baum und befestigt den Draht an der Spitze.
15. Ottilie vergräbt einen Knochen an der im Bauplan markierten Stelle. 126 Jahre Hundegenerationen buddeln dort das Erdloch.

### Finale und Epilog

16. Bruno drückt den Hebel. Der Draht ist zu kurz.
17. W1SCH schickt sein Ladekabel. Bruno verlängert den Draht und drückt erneut.
18. Der Blitz fährt durch den Baum in die Erde, es regnet Bratäpfel.
19. Funkstille. Bruno baut aus Toaster und Staubsauger einen Roboter. „Endlich. Dreck.“

## Flags für das Finale

`kontakt_w1sch`, `kontakt_ottilie`, `putzversprechen`, `kessler_weg`, `bauplan_komplett`, `baum_2026`, `draht_am_baum`, `loch_2026`

## Technik und Look

- Three.js, isometrische Kamera, Klick-Erkennung per Raycasting.
- Flache Schattierung, weiche Schatten, eigene Palette je Epoche.
- Räume, Gegenstände, Dialoge und Flags als Datenlisten getrennt vom Code.
- Später optional Blender für animierte Figuren (`.glb`) und GitHub für Versionen und Veröffentlichung.

## Fahrplan

1. Look in der Küche abstimmen.
2. Bruno, Laufen per Klick und Item-Kombinationen einbauen.
3. Akt 0 mit Dialogen fertigstellen und testen lassen.
4. Daten vom Code trennen.
5. Räume für 1900 und 2200 sowie die Gärten bauen.
6. Akte 1 bis 4 und das Finale einzeln umsetzen.
7. Animationen, Ton und Speicherstand ergänzen.
8. Veröffentlichen, etwa über GitHub Pages oder itch.io.

## Stand des Prototyps

Der [Look-Test](https://claude.ai/artifact/VqG26g5Pi1Sw5Gs6PgG6Hf) zeigt Brunos Küche mit Toaster, Brief, Babyfon, Gummihuhn, Inventar und Speisenaufzug. Noch offen sind Bruno als Figur, der Notizblock, der Staubsauger, die Antwort aus 1900 und alle weiteren Räume. Der Prototyp ist noch nicht im Browser getestet.
