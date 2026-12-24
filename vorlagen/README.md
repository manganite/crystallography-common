# Vorlage für eine neue App

`vorlagen/app/` ist eine lauffähige **Muster-App** mit allen gemeinsamen Bausteinen: Werkbank (Kopfzeile, Seitenleiste, Tafeln, Kenndaten, Erste Schritte, Hilfen, Telefon), Skript (Inhaltsverzeichnis, alle Kastentypen, Vertiefungskapitel, alle Abbildungsformen mit „In der App öffnen“, Abbildung mit Regler, Formel, Schema, Tabelle), Quiz (zwei Beispielfragen als Entwurf), Service Worker, Tests, Workflows, README (Gliederung für alle Apps), CHANGELOG, CITATION, SECURITY, Vorlagen für Issues und Pull Requests, CodeQL (erweiterte Einrichtung). Sie dient zugleich als **Musterseite**, um Änderungen an den gemeinsamen Stilen hell und dunkel anzusehen.

## Ansehen

```bash
node tools/sync.mjs vorlagen/app          # lib/common/ und tools/common/ anlegen (nicht im Repository)
cd vorlagen/app && python3 -m http.server 8000
```

## Neue App anlegen

1. Leeres Repository auf GitHub anlegen (Name auf Englisch, z. B. `plane-groups`), klonen.
2. Inhalt von `vorlagen/app/` hineinkopieren (ohne `lib/common/` und `tools/common/`).
3. Gemeinsame Dateien von einem Release-Tag übernehmen:
   ```bash
   cd crystallography-common && git checkout vX.Y.Z
   node tools/sync.mjs ../plane-groups
   ```
4. Ersetzen (alle Fundstellen, z. B. mit Suchen und Ersetzen im Editor):

   | Platzhalter | Wo | Ersetzen durch |
   |---|---|---|
   | `Muster-App` | Titel in allen Seiten (auch `og:title`, `og:site_name` und `name` im JSON-LD), Manifest, README, CITATION, Werkzeuge, `AGENTS.md`, `GUIDE.md` | Name der App; im Titel mit den Begriffen, nach denen gesucht wird (Leitfaden Abschn. 9) |
   | `muster-app` | Adressen in README, `AGENTS.md`, CITATION, `tools/skript-pdf.mjs`, `.github/ISSUE_TEMPLATE/config.yml`, im Kopf der vier Seiten (`canonical`, Open Graph, JSON-LD) und in `tests/common.test.mjs` | Name des Repositories |
   | `muster-quiz` | `js/quiz-kapitel.js`, `tests/common.test.mjs` | Präfix für den Speicher des Quiz (nicht ohne Grund ändern; Leitfaden Abschn. 7, 8) |
   | `muster-` | `sw.js` (Cache), `js/main.js` (`muster-intro`, `alleEinstellungenZuruecksetzen('muster')`) | eigenes Präfix (im Cache nicht ändern, weil `sw.js` alte Caches nach dem Präfix löscht; im Speicher nicht ohne Grund, Leitfaden Abschn. 8) |
   | Icons | `icons/` | eigene Icons (gleicher Stil: Motiv der App auf hellem Grund); `icons/vorschau.png` ist das Bild der Vorschau geteilter Links (`og:image`); in der Vorlage ein Platzhalter, in der App dasselbe wie das Vorschaubild des Repositorys (`docs/social-preview.png`, 1280 × 640 px, ohne Transparenz) |

5. Muster ersetzen: `js/main.js` (Logik der App, Bausteine und Klassennamen beibehalten), Grösse der Darstellung im `<style>` von `index.html` (die Anordnung der Tafeln kommt aus `app.css`), `js/hilfetexte.js` (in den Erste Schritten mit `zeige` das Bedienelement für die Bilder der Hilfeseite, in den Experimenten mit `kapitel` das Kapitel des Skripts), Modi in `js/hilfe-daten.js`, Skriptkapitel, Fragen. Bilder der Hilfeseite danach mit `node tools/common/hilfe-bilder.mjs` (braucht Playwright).
6. Offline-Liste in `sw.js` nachführen, sobald Dateien dazukommen (`tests/release.test.mjs` meldet fehlende).
7. README nach der Gliederung der Vorlage füllen (Bildschirmfoto `docs/screenshot.png`, Vorschaubild `docs/social-preview.png`), Kurzfassung in `CITATION.cff`.
8. GitHub: Pages auf „GitHub Actions“ stellen; Auftritt und Einstellungen nach [LEITFADEN.md](../LEITFADEN.md), Abschn. 9 und 10; die App in die Tabelle im README von crystallography-common und in `.github/ISSUE_TEMPLATE/config.yml` dort aufnehmen.

Regeln für Gestaltung, Bedienung, Skript und Quiz: [LEITFADEN.md](../LEITFADEN.md).
