# Changelog

Alle nennenswerten Änderungen an den gemeinsamen Dateien werden hier festgehalten.

Das Format folgt [Keep a Changelog](https://keepachangelog.com/de/1.1.0/), die Versionsnummern folgen [Semantic Versioning](https://semver.org/lang/de/). Solange die Version mit 0 beginnt, kann sich die Schnittstelle zwischen zwei Versionen ändern; der Abschnitt „Geändert“ sagt dann, was eine App anpassen muss.

## [Unreleased]

## [0.28.0] - 2026-12-28

Drei Korrekturen: Beim Umschalten der Tafeln auf dem Telefon bleibt der Fokus erhalten (#185), „Quiz starten“ wirkt erst, wenn das Skript geladen ist (#187), und das Werkzeug für die Hilfebilder löscht keine Bilder mehr, die es nicht erneuern konnte (#188). Für die Apps: `tafelZeigen`, `disabled` am Knopf `los` und `bereit`, wie unten.

### Hinzugefügt

- **Umschalter der Tafeln** (Leitfaden 5.4): `tafelZeigen(fig)` in `js/seite.js` zeigt auf dem Telefon Tafel a oder b und nimmt den Fokus mit. Für die Apps: statt des eigenen Codes in `js/main.js` aufrufen, wie in der Vorlage.
- **Hilfeseite:** Angabe `bereit` in den Daten (`js/hilfe-daten.js`), ein Element, das es erst gibt, wenn die App gezeichnet hat; `tools/hilfe-bilder.mjs` wartet darauf. Für die Apps: `bereit: '#info *'` ergänzen, wie in der Vorlage.

### Behoben

- **Telefon:** Wechselte man mit der Tastatur die Tafel, ging der Fokus verloren; jetzt geht er auf den Umschalter der neuen Tafel (#185).
- **Quiz:** „Quiz starten“ ist gesperrt, bis das Skript geladen ist; ein früher Klick lud bisher nur die Seite neu (#187). Für die Apps: `disabled autocomplete="off"` am Knopf `los` in `quiz.html`, wie in der Vorlage (ohne `autocomplete="off"` ist er in Firefox nach dem Neuladen wieder frei).
- **`tools/hilfe-bilder.mjs`** löscht ein vorhandenes Bild nicht mehr, wenn das neue nicht entsteht, sondern meldet es; es wartet auf die App (`bereit`), statt Bilder vor dem ersten Zeichnen zu verlangen (#188).

## [0.27.1] - 2026-12-27

In „Erste Schritte“ geht der Fokus nicht mehr verloren (#182). Für die Apps: nichts anzupassen.

### Behoben

- **Erste Schritte:** Nach einem Knopf mit einer Handlung („… wählen“) geht der Fokus auf „Weiter“ oder „Fertig“, statt verloren (#182).

## [0.27.0] - 2026-12-27

Eine gehaltene Eingabetaste wirkt nur noch dort, wo sie gedrückt wurde, und im Quiz geht der Fokus nicht mehr verloren (#156, #179); dazu die Regeln nach dem Projektstandard (#172). Für die Apps: `eingabetasteBegrenzen()` einmal in `js/main.js` aufrufen und beim Schliessen von „Erste Schritte“ den Fokus auf „Experimente“ setzen, wie in der Vorlage (in plane-groups schon so).

### Hinzugefügt

- **Gehaltene Eingabetaste** (Leitfaden 5.4): `eingabetasteBegrenzen()` in `js/seite.js`. Eine gehaltene Eingabetaste wirkt nur auf das Element, auf dem sie gedrückt wurde, nicht auf eines, das den Fokus danach bekommt. Für die Apps: einmal in `js/main.js` aufrufen; im Quiz ruft `initQuiz` sie auf. Ein eigener `keydown`-Handler für die Eingabetaste muss `defaultPrevented` selbst prüfen.

### Geändert

- **Regeln nach dem Projektstandard** (#172): `AGENTS.md` ist die Quelle der Regeln (`CLAUDE.md` importiert sie), Abläufe und Literatur stehen in `docs/`, die bisherigen Begründungen in `docs/entscheidungen-bis-2026-12.md`. Review nach Stufen statt für jeden PR durch einen unabhängigen Agenten; PR-Vorlage angepasst, neu ein Formular für Epics. Vorlage für neue Apps mit `AGENTS.md`, `CLAUDE.md` und `GUIDE.md`. Der gemeinsame Code ist davon nicht betroffen. In „Stereographische Projektion“ und „Symmetrie in der Ebene“ übernommen.
- **Vorlage:** `tests/release.test.mjs` prüft auch `version` und `date-released` in `CITATION.cff` (stereography#188). In „Stereographische Projektion“ und „Symmetrie in der Ebene“ übernommen.
- **Leitfaden 5.4:** Der Fokus geht nie verloren, wenn sich ein Knopf mit seiner eigenen Handlung sperrt oder verschwindet (#156).
- **Vorlage:** `js/main.js` ruft `eingabetasteBegrenzen()` auf; schliesst man „Erste Schritte“, geht der Fokus auf „Experimente“ darunter. Für die Apps: ebenso (`introZu` in `vorlagen/app/js/main.js`).

### Behoben

- **Quiz:** Hielt man beim Beantworten die Eingabetaste, wurde die Rückmeldung übersprungen (#179). Nach „Weiter“, „Quiz beenden“ und den übrigen Knöpfen, die mit ihrer Handlung verschwinden, geht der Fokus auf die neue Frage, das Ergebnis oder die Überschrift der Auswahl, statt verloren.

## [0.26.0] - 2026-12-24

Der Rechenkern symcrys ist jetzt in Rust: `sync.mjs --kern` übernimmt sein neues Paket (#171); dazu die Regel für die Stelle der Version (#167). Für die Apps: nichts zu tun, bis eine App den neuen Kern übernimmt; die bisherige Kopie in `lib/kern/` bleibt gültig.

### Geändert

- **Rechenkern symcrys in Rust** (#171): `sync.mjs --kern <symcrys-X.Y.Z.tgz>` übernimmt das Paket ab symcrys v0.18.0 nach `lib/kern/`: `dist/`, `pkg/` (mit dem WebAssembly), die Lizenz und einen selbst geschriebenen Einstieg `index.js` für Browser und Node. Der Weg über einen Checkout (`--kern ../symcrys`) und Pakete der früheren TypeScript-Bibliothek entfallen; das Manifest nennt keinen Tag und Commit mehr. `tools/server.mjs` liefert `.wasm` als `application/wasm`. Für die Apps: mit dem Kern auf die neue API umstellen, weiter nur `lib/kern/index.js` importieren (bei plane-groups statt `lib/kern/plane.js`) und die `.js` und die `.wasm` aus `lib/kern/` in die Offline-Liste nehmen; die bisherige Kopie bleibt gültig, bis eine App den neuen Kern übernimmt.
- **Stelle der Version** (#167, Leitfaden Abschn. 9): die zweite nur für eine neue Funktion oder einen Bruch von Link-Adressen, Speicher oder Lernstand; alles andere, auch ein Umbau ohne neue Funktion, die dritte. Die Vorlage des README verweist im Abschnitt „Versionen und Releases“ darauf, und ihre Tabelle „Aufbau“ nennt das Vorschaubild in `icons/`.
- **Label `idea`** (#169): Die Vorlage „Vorschlag“ setzt `idea` statt `idee`.

## [0.25.0] - 2026-11-22

Auffindbarkeit der Apps (#164): Regel, Muster und Prüfung für den Kopf jeder Seite; dazu nimmt `sync.mjs --kern ../symcrys` einen Checkout ab symcrys v0.5.0. Für die Apps: Kopf der vier Seiten wie in der Vorlage, Titel mit den Suchbegriffen, Beschreibungen mit 50 bis 160 Zeichen, `docs/social-preview.png` als `icons/vorschau.png` (in die Offline-Liste), Test aus `vorlagen/app/tests/common.test.mjs` übernehmen; die Titel von stereography und plane-groups stehen in deren `CLAUDE.md`.

### Hinzugefügt

- **Auffindbarkeit** (#164; Leitfaden Abschn. 9): Regel für den Kopf jeder Seite (Titel mit den Suchbegriffen, Beschreibung, `canonical`, Open Graph, JSON-LD) und die Prüfung `pruefeKopf(html, { adresse })` in `tools/kopf-pruefen.mjs`; die Vorlage hat die Angaben in allen vier Seiten, `icons/vorschau.png` (Platzhalter, in der Offline-Liste) und den Test in `tests/common.test.mjs`. Für die Apps: im Kopf von `index.html`, `skript.html`, `quiz.html`, `hilfe.html` die Angaben wie in der Vorlage ergänzen, den Titel mit den Suchbegriffen fassen, Beschreibungen auf 50 bis 160 Zeichen bringen (heute teils länger), `docs/social-preview.png` als `icons/vorschau.png` kopieren und in die Offline-Liste aufnehmen, den Test aus `vorlagen/app/tests/common.test.mjs` übernehmen.

### Geändert

- **Rechenkern aus einem Checkout von symcrys ab v0.5.0:** symcrys legt sein Paket seit v0.5.0 in `packages/ts` ab (daneben `packages/python`); `sync.mjs --kern ../symcrys` nimmt es von dort, statt mit „ist nicht symcrys“ abzubrechen. Die Warnung zu einem veralteten Build nennt den Ordner relativ zur Quelle (`packages/ts/dist/`). Das Paket aus dem Release (`symcrys-X.Y.Z.tgz`) hat den gleichen Aufbau wie bisher (`tools/sync.mjs`, #99; README, „Rechenkern symcrys“). Für die Apps: nichts zu tun; mit common v0.24.0 geht ein Checkout ab symcrys v0.5.0 über `--kern ../symcrys/packages/ts`.

## [0.24.0] - 2026-11-18

Rechenkern symcrys in die Apps übernehmen (#99). Für die Apps: nichts zu tun, bis eine App symcrys übernimmt; dann in der Prüfung der Offline-Liste `.d.ts` und `lib/kern/MANIFEST.json` auslassen, `lib/kern` in `codeql-config.yml` ergänzen und die Zeile `lib/kern/` in die Tabelle „Aufbau“ des README übernehmen.

### Hinzugefügt

- **Rechenkern symcrys in die Apps übernehmen** (#99; README, „Rechenkern symcrys“): `node tools/common/sync.mjs --kern <symcrys-X.Y.Z.tgz | symcrys-Ordner>` kopiert `.js` und `.d.ts` aus `dist/` ohne Verweise auf Source-Maps nach `lib/kern/`, mit `lib/kern/MANIFEST.json` (bei einem Paket mit dessen Prüfsumme) und `LICENSE.txt`; `check.mjs` (und damit `tests/common.test.mjs` der App) prüft auch diese Kopie, `eslint-basis.mjs` lässt sie aus. Leitfaden Abschn. 9, `CLAUDE.md` (Entscheidung „Einbindung“ und Ablauf „Rechenkern symcrys übernehmen“), Arbeitsbereich (`lib/kern` schreibgeschützt) und Vorlage (CodeQL, Offline-Liste ohne `.d.ts` und Manifeste, Zeile `lib/kern/` in der Tabelle „Aufbau“ des README) ergänzt. Für die Apps: nichts zu tun, bis eine App symcrys übernimmt; dann in der Prüfung der Offline-Liste `.d.ts` und `lib/kern/MANIFEST.json` auslassen (wie in `vorlagen/app/tests/release.test.mjs`) und `lib/kern` in `codeql-config.yml` ergänzen und die Zeile `lib/kern/` in die Tabelle „Aufbau“ des README übernehmen.

## [0.23.0] - 2026-11-15

Abschnittsnummern und Verweise im Skript (#85), Touch-Ziele nach dem zuletzt benutzten Gerät (#135), Tooltips im Browser prüfen und längere als genannte Ausnahme (#114), Einzug der Experimente (#123), Ablauf bei gescheitertem Deploy (#142). Für die Apps: in `js/skript.js` `abschnitte()` vor `inhaltsverzeichnis()` aufrufen und im Test `pruefeAbschnittsverweise` prüfen; Verweise im Skript, die nur den Titel nennen, auf „Abschnitt x.y“ umstellen (stereography); eigene Regeln mit `@media (pointer: coarse)` für Touch-Ziele durch `var(--ziel)` usw. ersetzen; im Browserlauf je Modus `fehlendeTooltips` aufrufen, Tooltips nach Leitfaden 5.3 straffen und im Test `pruefeTooltips` mit `laenger` aufrufen, wo einer als Ausnahme länger ist; den Absatz zum gescheiterten Deploy ins README übernehmen; Bilder der Hilfeseite neu erzeugen.

### Hinzugefügt

- **Abschnittsnummern und Verweise im Skript** (`js/skript-kern.js`, `css/skript.css`, Leitfaden Abschn. 6; Entscheidung Thomas, #85): `abschnitte()` schreibt Kapitel und laufende Nummer in die Überschriften der Abschnitte und ins Inhaltsverzeichnis (auch im PDF und in dessen Lesezeichen) und macht Verweise wie „Abschnitt 4.5“ oder „Abschn. 4.5“ zu Links, ein einzelner Verweis mit dem Titel des Abschnitts („Abschnitt 4.5 „Titel““), eine Liste mit dem Titel als Tooltip; Zitate anderer Werke, Links und `.quellen` bleiben Text. Verweise nennen die Nummer, nicht den Titel (Entscheidung Thomas, 15.11.2026). Für die Tests der Apps `pruefeAbschnittsverweise(html)` (Verweis ohne Abschnitt, Abschnitt ohne `id`, Verweis über eine Elementgrenze, Titel schon von Hand geschrieben, Verweis im Satz eines zitierten Werks) und `skriptGliederung(html)`. Für die Apps: `abschnitte()` in `js/skript.js` vor `inhaltsverzeichnis()` aufrufen und einen Test mit `pruefeAbschnittsverweise` ergänzen (Muster in der Vorlage, `tests/skript.test.mjs`).
- **Tooltips im Browser prüfen** (`tools/tooltips-pruefen.mjs`, #114): `fehlendeTooltips(page, { ohne })` meldet sichtbare Bedienelemente ohne Tooltip, auch ohne `id` und im Code erzeugte; Ausnahmen in `AUSNAHMEN`. Browsertests: der Helfer, Tooltips an gesperrten Knöpfen in Chromium und Firefox (Job `browser`) und WebKit (neuer Job `webkit` auf macOS), das Bildwerkzeug an der Vorlage. Für die Apps: im Browserlauf je Modus `fehlendeTooltips` aufrufen.

### Geändert

- **Ausnahmen der Tooltips** (Leitfaden 5.3; Thomas, 15.11.2026, #114): alle Links (auch Begriffe der Kenndaten und Fusszeile) und die Knöpfe der Experimente und Erste Schritte, Liste und laufender Ablauf. Länge: straffen statt Angaben zur Funktion streichen; ein etwas längerer Tooltip ist als Ausnahme erlaubt, die der Test der App nennt (`pruefeTooltips` mit Option `laenger`, Grenze `TIP_MAX_AUSNAHME` = 160 Zeichen).
- **Bilder der Hilfeseite** (`tools/hilfe-bilder.mjs`; Thomas, 15.11.2026, #114): Fehlt links neben einem grossen nummerierten Baustein der Platz (Übersichtsbild), bekommt die Seite für das Bild links Rand und grössere Abstände; die Nummern stehen dann links neben den Bausteinen statt auf der Rahmenlinie. Für die Apps: Bilder neu erzeugen.
- **Vorlage, README** (#142): Unter „Versionen und Releases“ steht, was zu tun ist, wenn der Deploy mit „Fetching artifact metadata failed“ scheitert (neuer Lauf per `workflow_dispatch` auf den Tag statt „Re-run failed jobs“). Für die Apps: den Absatz in ihr README übernehmen.
- **Touch-Ziele nach dem zuletzt benutzten Gerät** (`css/app.css`, Leitfaden Abschn. 5.2; Entscheidung Thomas, #135): 40 px auch auf einem Laptop mit Touchscreen, der `pointer: fine` meldet, nach dem Tippen; mit der Maus auf einem Gerät mit `pointer: coarse` die Grössen für die Maus. Die Grössen stehen in Variablen (`--ziel`, `--ziel-gross`, `--ziel-kaestchen`, `--ziel-regler`, `--ziel-info-rand`), die nur bei Touch einen Wert haben. Für die Apps: eigene Regeln mit `@media (pointer: coarse)` auf `var(--ziel)` umstellen (z. B. `min-height: var(--ziel)`; hat das Element mit der Maus eine eigene Grösse, als Ersatzwert in derselben Deklaration, `var(--ziel, 36px)`, weil die ungültige Deklaration sonst auch die frühere Regel ersetzt); Regeln mit `:root[data-zeiger="touch"]` für Touch-Ziele entfallen.
- **Gerät nur bei `pointerdown` und `pointermove`** (`js/help.js`, #135): Nach einem Tippen verschiebt sich das Layout, und der Browser meldet unter dem ruhenden Mauszeiger ein `pointerover` vom Typ `mouse`; das schaltete auf „maus“ zurück. Tooltips beginnen jetzt auch bei `pointermove`, nach einem Tippen erst, wenn sich die Maus bewegt.
- **Einzug der Experimente** (`js/ablauf.js`, `css/app.css`, #123): breit (1,9em) nur, wenn die Liste eines Modus zweistellige Nummern hat (Klasse `zweistellig`), sonst wieder 1,3em; in einer gegliederten Liste für alle Teillisten.

## [0.22.0] - 2026-11-15

Hilfeseite als Anleitung zur Bedienung (#114): Überblick, Bedienkonzepte, je Modus Nachschlagen mit nummerierten Bildern, Anleitungen, Experimente, typische Fragen, Technik; gemeinsame Texte in `js/hilfe-gemeinsam.js`; Verweise aus dem ⓘ. Für die Apps: `experimentAusAdresse` umstellen (Experimente statt Kennungen, Optionen statt Funktion); `js/hilfe-daten.js` um die neuen Teile ergänzen, `hilfe` in `SECTIONS` und `hilfeModus` in `initHelp`, im Test `verweise` an `pruefeHilfe`; Bilder neu erzeugen und mit `lib/common/js/hilfe-gemeinsam.js` in die Offline-Liste von `sw.js` aufnehmen.

### Hinzugefügt

- **Gemeinsame Texte der Hilfeseite** (`js/hilfe-gemeinsam.js`, #114): Teile der App, die Familie, gemeinsame Bedienkonzepte (Seitenleiste und Tafeln, Abschnitte und ⓘ, Werkzeuge, Schalter und Handlungen, gesperrte Bedienelemente, Zeichen und Farben, Erste Schritte und Experimente) sowie Link, Speicher, Zurücksetzen, offline, Export, Geräte, Tastatur. Die App ergänzt sie (`ergaenzungen`) oder lässt einen weg (`ohne`).
- **Verweis aus dem ⓘ auf die Hilfeseite** (`js/help.js`, `css/app.css`, #114): Ein Abschnitt mit `hilfe` endet mit „Mehr in der Hilfe“; `{modus}` darin ersetzt `initHelp({ hilfeModus })` beim Aufklappen.

### Geändert

- **Hilfeseite als Anleitung** (`js/hilfe-seite.js`, `css/hilfe.css`, Leitfaden 5.3; Entscheidungen Thomas, 15.11.2026, #114): Gliederung Überblick, Bedienkonzepte, je Modus Nachschlagen (Bereiche mit nummerierten Bildern), Anleitungen und Experimente, typische Fragen, Link und Geräte. `HilfeDaten` neu mit `zweck`, `modi[].zweck`, `ueberblick`, `konzepte`, `bereiche`, `anleitungen`, `fragen`, `ergaenzungen`, `ohne`, `repo`, `skript`; alle optional. `hilfeAnker` liefert die Anker der Seite; `pruefeHilfe` prüft zusätzlich doppelte Anker und Bilder, die gemeinsamen Texte, Adressen der Fragen und die Ziele der ⓘ (`verweise`). `HilfeBild` hat jetzt `zeige` als Liste, `nummern`, `ausschnitt`, `quelle` und `vorher`; ein `Schritt` hat neu `vorher` (Typ `BildHandlung` in `js/ablauf.js`), `pruefeHilfe` prüft es. Leitfaden 5.3: keine feste Zahl der Anleitungen mehr.
- **Bilder der Hilfeseite** (`tools/hilfe-bilder.mjs`): nummerierte Marken für Bereiche, Ausschnitt per Selektor; ein Ausschnitt, der höher als das Fenster ist oder einen eigenen Scrollbereich hat, wird ganz abgebildet (vorher begann er bei hohen Tafeln mitten in der Tafel, #114). Nummern überdecken keine andere Marke; `vorher` eines Schritts stellt per Klick und Ziehen einen Zustand her, der nicht in der Adresse steht (gewähltes Werkzeug, Striche). Findet eine Nummer keinen freien Platz, meldet das Werkzeug es.
- **`experimentAusAdresse`** (`js/hilfe-seite.js`, #114): nimmt die Experimente (Kennung und Modus) statt der Kennungen und Optionen `{ modusWaehlen, einstiegSchliessen, oeffnen }` statt einer Funktion. Ein Experiment aus einem anderen Modus startet so im richtigen Modus (vorher beendete der Abgleich der Karte es gleich wieder), und ohne Hash erscheinen die Erste Schritte nicht zugleich.
- **`CLAUDE.md` und Leitfaden** (#114): Entscheidung „Ausbau zur Anleitung“ mit Gründen; Leitfaden Abschn. 10: eine neue App kommt auch in den Text „Die App-Familie“ von `js/hilfe-gemeinsam.js`.
- **Vorlage:** Muster der neuen Daten der Hilfeseite, Verweise aus dem ⓘ, `hilfe.html` im Test auf Verweise zur Vorlesung, `?experiment=` im README.

## [0.21.0] - 2026-11-15

Experimente nach Kapiteln nur bei mindestens 2 je Kapitel im Schnitt (neuer Export `SCHNITT_AB`); Literatur in einer Zotero-Sammlung. Für die Apps: nichts anzupassen, die Reihenfolge der Experimente nach Kapiteln erfüllen beide schon; flach werden „Kristallformen“ (stereography) und „Gitter und Basis“ (plane-groups).

### Geändert

- **Experimente nach Kapiteln nur bei mindestens 2 je Kapitel im Schnitt** (`js/ablauf.js`, `js/hilfe-seite.js`, Leitfaden 5.3; Entscheidung Thomas, 15.11.2026): `nachKapitel` gliedert ab 6 Experimenten eines Modus nur noch, wenn im Schnitt mindestens `SCHNITT_AB` = 2 auf eine Gruppe kommen (Kapitel mit Einträgen, dazu „Weitere“); sonst bleibt die Liste flach in der Reihenfolge der Daten, in App und Hilfeseite gleich. `pruefeAblaeufe` meldet mit `kapitel` neu auch Daten eines Modus, die nicht in der Reihenfolge der Kapitel stehen, damit die Nummern flach und gegliedert gleich sind. Für die Apps: die Experimente in den Daten je Modus nach den Kapiteln des Skripts ordnen; `kapitel` bleibt ab 6 Experimenten je Modus Pflicht.
- **`CLAUDE.md`, Literatur** (Thomas, 14.11.2026): Die Quellen der Familie liegen in Thomas' Zotero in der Sammlung „Projekte › Crystallography-Apps“; neu zitierte Quellen kommen dort hinzu, Webseiten ohne DOI oder ISBN in raindrop.io. Für die Apps: nichts anzupassen.

## [0.20.0] - 2026-11-13

ⓘ auf allen Geräten (#140), Leitfaden 5.1 und 5.2 geschärft (plane-groups#162). Für die Apps: Texte zum ⓘ und Bilder der Hilfeseite nachführen (Einzelheiten unter „Geändert“).

### Geändert

- **ⓘ auf allen Geräten** (`js/help.js`, `css/app.css`, Leitfaden 5.3; Entscheidung Thomas, 12.11.2026, #140): Das ⓘ an den Abschnittsköpfen erscheint jetzt auch mit Maus oder Trackpad, damit die Einleitungen der Abschnitte nicht vom Gerät abhängen. Es bricht nie allein in eine neue Zeile (vorher in stereography unter „Symmetrie und allgemeine Lage“): In einer `summary` steht es fest am letzten Wort (`.nobr`), in einer Kartenüberschrift (`h2`) wie bisher rechts. Trefferfläche nach dem zuletzt benutzten Gerät: mit der Maus 28 px, mit Touch wie bisher 40 px. Das ⓘ hat selbst einen Tooltip. Der Titel einer `summary` steht dafür in `.sumtitel` in `.sumlabel`, `.sumhint` daneben; `data-touch` an `<html>` entfällt. Browsertest erweitert; in der Vorlage nennt die Karte „Erste Schritte“ mit der Maus auch das ⓘ. Für die Apps: Texte, die das ⓘ nur für Touch erwähnen (z. B. `.only-fine` in „Erste Schritte“), und Einleitungen im ⓘ (`intro`), die auf Touch formuliert sind („antippen“), anpassen; Bilder der Hilfeseite neu erzeugen (Abschnittsköpfe zeigen jetzt das ⓘ); Hinweistexte der Seitenleiste können ins ⓘ (Leitfaden 5.1).
- **Leitfaden 5.1 und 5.2** (Entscheidungen Thomas, 13.11.2026, plane-groups#162): Zur Tafel gehören auch Erklärabläufe (Auswahl im Kopf, Leiste zum Durchschalten unter der Zeichnung), Übergänge in einen anderen Modus (beim Ergebnis, meist in den Kenndaten) sowie Zoom und Verschieben der Ansicht. Zoom einer Tafel: Mausrad, Zwei-Finger-Geste, + und − für die Tastatur, kein Regler. Unter einem gesperrten Element nur der Grund in einem Halbsatz, Erklärungen im ⓘ. Für die Apps: plane-groups#162; in stereography fehlen + / − im 3D-Fenster (stereography#144).

## [0.19.0] - 2026-11-12

Leitfaden 5.3 zu Tooltips und Experimenten, schmalere Spalte der Gruppenwahl. Für die Apps: Tooltips und Experimente nach Leitfaden 5.3 durchsehen; sonst nichts anzupassen.

### Geändert

- **Leitfaden 5.3, Tooltips und Experimente** (Thomas, 12.11.2026): Tooltips nennen kurz die Funktion oder eine nötige Angabe, sonst nur, was nicht zu sehen ist; keine Wiederholung von Beschriftung oder Aufbau, keine Begründungen des Features. Jedes Experiment steht für sich und knüpft nicht an ein anderes an. Für die Apps: Tooltips und Experimente danach durchsehen.
- **Gruppenwahl:** Die Spalte mit den Namen der Kristallsysteme (`.sysrow`) ist 78 statt 86 px breit, damit mehr Knöpfe in eine Zeile passen (#130). In stereography stehen die Knöpfe von „Tetragonal“ und „Hexagonal“ in zwei statt drei Zeilen; die Seitenleiste in „Punktgruppen“ wird am Laptop (1440 × 900) und auf dem iPad 67 px kürzer (1194 → 1127 px), „Kristallformen“ hat keine Gruppenwahl. In plane-groups ändert sich nichts. Kein Name bricht zusätzlich um: Der längste ohne Trennstelle, „schiefwinklig“, ist 69 px breit, mit der Ersatzschrift DejaVu Sans 76 px; „Ortho­rhombisch“ bricht wie bisher an der Trennstelle.

## [0.18.0] - 2026-11-12

Seitenleiste und Tafel (#130): Grundsatz im Leitfaden, Export als ein Knopf mit Menü, Knöpfe als Symbol. Für die Apps: Export-Knöpfe durch `exportMenue` ersetzen, die ID des Knopfs in `ohne` des Tooltip-Tests, Seitenleiste nach dem Grundsatz prüfen (Einzelheiten unter „Geändert“).

### Neu

- **Export als ein Knopf mit Menü** (`exportMenue` in `js/seite.js`, Stile in `css/app.css`; #130, Leitfaden 4 und 5.1; Entscheidung Thomas, 12.11.2026): Ein Knopf „Export ▾“ je Tafel öffnet ein Menü mit den Einträgen der App (z. B. „Kopieren (PNG)“, „SVG-Datei speichern“, „PNG-Datei speichern“), damit der Kopf der Tafel einzeilig bleibt. Zugänglich nach dem Muster „Menu Button“ (WAI-ARIA): `aria-haspopup`, `aria-expanded`, `aria-controls`, Einträge als `menuitem`; Pfeiltasten, Pos1, Ende, Esc, Tab; Klick ausserhalb schliesst; Einträge auf Touch-Geräten mindestens 40 px hoch. Ohne Platz links (Knopf am Zeilenanfang) öffnet das Menü linksbündig. Rückmeldung („Kopiert“, „Nicht möglich“) kurz im Knopf. Rückmeldung auch als Statusmeldung für Screenreader. Dazu `herunterladen(blob, name)` und `inZwischenablage(png)` (`png` liefert das PNG als Promise; Safari: Aufruf in der Klick-Behandlung), die beide Apps bisher je selbst hatten. Browsertest `tests/browser/export.test.mjs`.
- **Knöpfe als Symbol in der Werkzeugleiste** (`.tools button.sym`, #130, Leitfaden 5.1): Symbol 18 px, auf Touch-Geräten (auch nach dem Tippen auf einem Laptop mit Touchscreen) mindestens 40 × 40 px; ebenso die Einträge des Export-Menüs; Name im `aria-label`, Erklärung im Tooltip.

### Geändert

- **Leitfaden 5.1, 5.2, 5.3, 4: Seitenleiste und Tafel** (Entscheidung Thomas, 12.11.2026, #130): Die Seitenleiste sagt, was da ist; die Tafel trägt, was man auf der Zeichnung tut (Werkzeuge, Rückgängig, Löschen, Einrasten, Lupe). Anleitungen gehören in Tooltip, ⓘ und Legende, nicht in die Seitenleiste. Eigenschaften, die das gewählte Objekt nicht hat, fehlen, statt gesperrt zu sein; „gesperrt mit Grund“ bleibt für Schalter, die gerade ruhen. Export als ein Knopf mit Menü; Ausnahme für Tooltips jetzt „Export-Menü“ statt „Export-Knöpfe mit Text“, Knöpfe als Symbol immer mit Tooltip und `aria-label`. Vorlage: Export-Menü und Lupe als Symbol in Tafel A, Test der Tooltips mit `export-a` unter den Ausnahmen. Für die Apps: Export-Knöpfe durch `exportMenue` ersetzen (eigene `download`/`laden`, `flash`/`melden` und Kopieren entfallen), `ohne` im Test der Tooltips anpassen, Seitenleiste nach dem Grundsatz prüfen.

## [0.17.0] - 2026-11-12

Entwicklung vor Stabilität im Leitfaden (#126); `CHROMIUM_PFAD` für alle Werkzeuge, auch das Skript-PDF (#125); CI ohne apt (#128). Für die Apps: `KONTRASTE_CHROME` in eigenen Werkzeugen durch `CHROMIUM_PFAD` ersetzen (plane-groups `tools/entwurf-pruefen.mjs`); sonst ohne Anpassung übernehmbar.

### Geändert

- **Leitfaden 5.2, 7, 8, 9, 10: Entwicklung vor Stabilität** (Entscheidung Thomas, #126): Solange eine App in Entwicklung ist, dürfen sich Link-Adressen und Speicher ohne Umrechnung ändern; Code zum Umrechnen alter Links und Speicherstände wird entfernt. Geänderte Bedeutung heisst neuer Schlüssel, geändertes Format neue Version; Bruch des Link-Formats als MINOR mit Hinweis im CHANGELOG. Das gilt auch für den Lernstand (Quiz, Experimente). Links und Anker, die eine andere App nutzt, nur mit PR dort und abgestimmten Releases. Stabil werden Link-Adressen und Speicher erst, wenn die App ihre endgültige Form erreicht hat; die `CLAUDE.md` der App vermerkt den Stand. READMEs der Vorlage entsprechend. Für die Apps: Stand in der `CLAUDE.md` vermerken, Umrechnungen alter Links und Speicherstände entfernen (eigene PRs).
- **Umgebungsvariable `CHROMIUM_PFAD` statt `KONTRASTE_CHROME`** (#125): Der Pfad eines vorhandenen Chromium gilt jetzt für alle Werkzeuge (Kontraste, Hilfebilder, Skript-PDF, Browsertests) und heisst deshalb neutral. Der alte Name gilt nicht mehr, ohne Warnung. Für die Apps: eigene Werkzeuge mit der Variable (in plane-groups `tools/entwurf-pruefen.mjs`) im PR der Übernahme umstellen.

### Behoben

- **`tools/skript-pdf.mjs` mit vorhandenem Chromium** (#125): Wie `kontraste.mjs` und `hilfe-bilder.mjs` nimmt das Werkzeug jetzt den Pfad eines vorhandenen Chromium aus `CHROMIUM_PFAD` (oder der neuen Option `chrome`); so entsteht `skript.pdf` auch dort, wo Playwright seinen eigenen Browser nicht laden kann (Cloud-Sitzung).
- **CI ohne apt** (#128): Der Browser für die Tests wird ohne `--with-deps` installiert, also ohne Systempakete über `apt`; am 11.11.2026 scheiterten die Jobs mehrfach, weil der Runner die Paketquellen von Ubuntu nicht erreichte. Ebenso in den Workflows der Vorlage (`ci.yml`, `deploy.yml`, `release.yml`). Für die Apps: dieselbe Änderung in ihren Workflows.

## [0.16.0] - 2026-11-09

Experimente ab 6 je Modus nach Kapiteln gegliedert (#107); Regel und Prüfhelfer für Tooltips, Hinweise für Maus und Touch nach dem benutzten Gerät, Browsertests in der CI (#114); zweistellige Nummern der Experimente nicht mehr abgeschnitten. Für die Apps: ohne Anpassung übernehmbar (ohne `kapitel` bleibt die Liste flach); danach `kapitel` je Experiment und der Tooltip-Test der Vorlage mit gekürzten Texten (Einzelheiten unter „Neu“).

### Neu

- **Experimente nach Kapiteln** (`ablauf.js`, `hilfe-seite.js`, #107, Leitfaden 5.3; Entscheidungen Thomas, 9.11.2026): Ab 6 Experimenten in einem Modus gliedern die Liste in der App und die Hilfeseite sie nach den Kapiteln des Skripts, je Kapitel mit Titel (Nummer und Kurztitel wie im Quiz, für Screenreader mit „Kapitel“ davor; in der Seitenleiste als Beschriftung der Liste mit `aria-labelledby`, auf der Hilfeseite als Überschrift), durchgehend nummeriert. Neues Feld `kapitel` in `Ablauf` und `Erzeugt`, neue Option `kapitel` (`KAPITEL` der App) in `ablaufKarte`, `HilfeDaten` und `pruefeAblaeufe`, dritter Parameter von `listeHTML` (meldet unbekannte Kapitel und ab der Schwelle fehlende); `nachKapitel`, `kapitelTitel` und `GLIEDERN_AB` exportiert. Ohne Kapitel bleibt die Liste flach wie bisher. Vorlage nachgeführt (Daten, `main.js`, `hilfe-daten.js`, Test). Für die Apps: jedem Experiment `kapitel` geben und `kapitel: KAPITEL` an `ablaufKarte`, in `js/hilfe-daten.js` und im Test an `pruefeAblaeufe` übergeben; erzeugte Experimente in ihr Kapitel einordnen.
- **Tooltips prüfen** (`help.js`, #114, Leitfaden 5.3; Entscheidungen Thomas, 9.11.2026): `pruefeTooltips(html, tips, { ohne, max })` meldet für die Tests der App Bedienelemente mit `id` in `index.html` ohne Tooltip (ausser den Ausnahmen in `ohne`), veraltete Ausnahmen, ein `title` neben einem Tooltip (der Browser zeigte zwei) und Tooltips über `TIP_MAX` (120) Zeichen. Regel im Leitfaden: jedes Bedienelement mit Tooltip, ein kurzer Satz als Richtwert; ausgenommen selbsterklärende Links, Schliessen „×“, Export-Knöpfe mit Text und die Köpfe einklappbarer Abschnitte. Vorlage: Test ergänzt, Tooltip für „Link kopieren“ in `TIPS` statt als `title`, Tooltip von „Alle Einstellungen zurücksetzen“ gekürzt. Für die Apps: Test nach der Vorlage übernehmen (Ausnahmen je App in `ohne`), zu lange Tooltips kürzen (Ausführlicheres ins ⓘ; heute über 120 Zeichen: stereography 28, plane-groups 23), `title` an Bedienelementen mit Tooltip entfernen.
- **Browsertests in der CI** (`tests/browser/`, Job `browser`, #114): zuerst für `help.js` mit Maus, Tastatur und Touchscreen, auch auf einem Gerät mit `pointer: coarse`. Für die Apps: nichts anzupassen.

### Geändert

- **`CLAUDE.md`, Übernahme in die Apps** (#121): Offene PRs einer App, die nur `CHANGELOG.md` berühren, halten eine Übernahme nicht auf (Entscheidung Thomas, 9.11.2026). Für die Apps: nichts anzupassen.
- **Hilfeseite: Experimente ohne Modus** (`hilfe-seite.js`, #107) erscheinen wie in der App in jedem Modus, nicht nur im ersten. Für die Apps: nichts anzupassen (alle Experimente haben einen Modus).
- **Texte für Maus und Touch und das ⓘ nach dem benutzten Gerät** (`help.js`, `css/app.css`, #114): `help.js` setzt `data-zeiger` (`maus` oder `touch`) an `<html>`; `.only-fine` und `.only-coarse` folgen dem zuletzt benutzten Gerät statt nur der Media Query (vorher sagte die Karte „Erste Schritte“ auf einem Laptop mit Touchscreen „Das ⓘ … erklärt“, obwohl Tooltips erschienen). Ein Stift zählt als Touch. Das ⓘ erscheint ausserdem ab dem ersten Tippen (`data-touch`), auch wenn der Browser `hover: hover` meldet; meldet er `hover: none`, bleibt es wie bisher immer sichtbar. Vor der ersten Eingabe gilt die Media Query wie bisher. Für die Apps: nichts anzupassen.

### Behoben

- **Zweistellige Nummern der Experimente** (`css/app.css`, #107): Ab zehn Experimenten wurde die Nummer links abgeschnitten („0.“ statt „10.“); die Liste hat jetzt Platz für zwei Stellen. Für die Apps: nichts anzupassen.

## [0.15.1] - 2026-11-09

Tooltips auch auf Laptops mit Touchscreen. Für die Apps: nichts anzupassen.

### Geändert

- **Leitfaden 5.3 und `CLAUDE.md`:** Alles Weitere zur Hilfe (vollständige Anleitung, Tooltips, typische Fragen) sammelt jetzt #114 statt #110. Für die Apps: nichts anzupassen.

### Behoben

- **Tooltips auf Laptops mit Touchscreen** (`help.js`, #114): Tooltips erschienen nur, wenn der Browser die Maus als primäres Zeigegerät meldete (`(hover: hover) and (pointer: fine)`). Edge und Chrome unter Windows melden auf Laptops mit Touchscreen oft `pointer: coarse`, auch mit angeschlossener Maus; dann fehlten alle Tooltips (gemeldet von Thomas, Edge mit Maus). Massgebend ist jetzt das zuletzt benutzte Gerät: Maus (Tooltip beim Überfahren, auch über Polen mit `showTipAt`), Tastatur (beim Fokus) oder Touchscreen (kein Tooltip, auch nicht beim Tippen in ein Eingabefeld). Leitfaden 5.3 nachgeführt. Für die Apps: nichts anzupassen.

## [0.15.0] - 2026-11-08

Hilfeseite (#24): Anleitungen aus den Erste Schritten mit Bildern der Bedienung, Experimente als Liste; „?“ führt zur Hilfeseite. Für die Apps: Hilfeseite nach der Vorlage anlegen (Einzelheiten unter „Neu“).

### Neu

- **Hilfeseite** (#24, Leitfaden 5.3): `js/hilfe-seite.js` baut aus den Daten der App (`js/hilfe-daten.js`: Modi, Erste Schritte, Experimente) die Seite `hilfe.html`: je Modus die Erste Schritte als Anleitung mit Bildern der Bedienung und „In der App zeigen“, danach die Experimente als Liste mit „In der App ausprobieren“ (`?experiment=<id>`; in der App startet `experimentAusAdresse` das Experiment). Stile in `css/hilfe.css` (nach `skript.css`). `tools/hilfe-bilder.mjs` erzeugt die Bilder (Ausschnitt um das Bedienelement aus `zeige`, umrahmt, hell); `pruefeHilfe` prüft im Test der App Bilder und Bedienelemente. Neue Felder `zeige` (Bedienelement im Bild) und `bild` (Link-Adresse des Bildes, nach einer Aktion) im Schritt (`ablauf.js`, geprüft von `pruefeAblaeufe`); `ohneHTML` aus `ablauf.js` exportiert (Alternativtexte). Vorlage mit `hilfe.html`, `js/hilfe.js`, `js/hilfe-daten.js`, Bildern unter `hilfe/`. Für die Apps: Seite, Daten und Bilder nach der Vorlage anlegen; `zeige` in den Erste Schritten ergänzen, nach einer Aktion auch `bild` (oder die Handlung als Link-Adresse schreiben, dann gibt es auch „In der App zeigen“); „?“ als Link auf `hilfe.html` statt Knopf, dabei Klick-Handler und `aria-expanded` von `help-open` entfernen und dessen Tooltip anpassen; `experimentAusAdresse(karte, ids, oeffnen)` aufrufen (öffnet den Abschnitt „Experimente“ vor dem Start); `sw.js` (Seite in `PAGES`, Dateien und Bilder in `FILES`), `deploy.yml` (`hilfe.html`, `hilfe`), `tests/release.test.mjs` (`hilfe.html` und Ordner `hilfe/` in der Offline-Liste) und den Test aus `tests/common.test.mjs` der Vorlage übernehmen.

### Geändert

- **„?“ führt zur Hilfeseite** (Leitfaden 5.1, 5.3; Entscheidung Thomas, 4.11.2026): Die Erste Schritte öffnet es nicht mehr; sie erscheinen beim ersten Aufruf eines Modus und nach „Alle Einstellungen zurücksetzen“. `a.helpbtn` in `css/app.css` für den Link; „?“ auf Touch-Geräten 40 px statt 36 px (Leitfaden 5.2). Für die Apps: siehe oben.
- **Leitfaden 5.3:** festgehalten, dass die Erste Schritte nicht erscheinen, solange die Adresse einen Zustand enthält, auch nach dem Neuladen (Entscheidung Thomas, 4.11.2026; in beiden Apps schon so). Die Vorlage wendet jetzt beim Laden die Adresse an und übernimmt nur bekannte Gruppen. Für die Apps: nichts anzupassen.

## [0.14.0] - 2026-11-08

Barrierefreiheit: Screenreader lesen HM-Symbole, Indizes und Querstriche genauer; Kontraste nach WCAG 2.2 gemessen und die Farben (hell) angepasst. Für die Apps: eigene Eingabefelder mit `var(--field)` umranden; Befunde in den eigenen Abbildungen nach plane-groups#114 und stereography#119; sonst nichts anzupassen.

### Neu

- **Ansage von HM-Symbolen und Indizes** (`format.js`, #82): `hmHTML` und `hklHTML` liefern das Symbol als `<span role="img">` mit Ansagetext; neu `hmLabel` und `hklLabel` dafür. Ein Screenreader liest die Zeichen einzeln, den Querstrich „quer“, den Bruchstrich „über“ (4̄2*m* „4 quer, 2, m“, (1̄10) „1 quer, 1, 0“). Die Ansage der Experimente liest dieselben Texte. Leitfaden 4 und `CLAUDE.md` nachgeführt. Für die Apps: nichts anzupassen; Tests, die die Ausgabe von `hmHTML`/`hklHTML` wörtlich erwarten, vergleichen künftig mit dem Aufruf selbst.
- **Kontraste messen** (#65): `tools/kontraste.mjs` misst Text und SVG-Grafik der gerenderten Seiten nach WCAG 2.2, hell und dunkel (Leitfaden 5.4, README „Entwicklung“); `tests/kontraste.test.mjs` prüft die Farbpaare der gemeinsamen Stile ohne Browser. Für die Apps: nichts anzupassen; das Werkzeug kommt als `tools/common/kontraste.mjs` mit.

### Geändert

- **Farben, hell** (`css/base.css`, #65): `--ax2` und `--dir2` #2f855a → #2b7a53 (als Text auf Karten 4,31 : 1), `--dir3` #a16207 → #9b5f07, `--accent2` #c2410c → #bc3f0c (im Warnkasten 4,39 : 1), als Beschriftung `--fc4` #dd6b20 → #b6581a, `--fc5` #7c8a12 → #6d7910, `--fc7` #718096 → #667488; alle als Text jetzt mindestens 4,5 : 1. Dunkel unverändert. Für die Apps: nichts anzupassen; Bilder und Abbildungen werden etwas dunkler.
- **Grenze von Eingabefeldern** (#65): neue Variable `--field` (hell #808b96, dunkel #606d7a, 3 : 1 nach WCAG 1.4.11) für `select` statt `--line`. Für die Apps: eigene Eingabefelder ebenfalls mit `var(--field)` umranden.
- **Leitfaden 4 und 5.4:** Beschriftungen in Abbildungen mit denselben Schwellen wie Text, `--field`, Ausnahmen und Messung festgehalten. Für die Apps: Befunde in den eigenen Abbildungen nach plane-groups#114 und stereography#119.
- **Querstrich für Screenreader** (`css/base.css`, #82): Alternativtext „quer“ nach der Ziffer (`.ov::after`) statt „−“ davor; x̄ wird „x quer“ gelesen, wie in den Symbolen. Für die Apps: nichts anzupassen.
- **Leitfaden 9:** Der gemeinsame Rechenkern (#99) ist ein eigenes Projekt in TypeScript und auf Englisch; für ihn gilt der Leitfaden nicht. Für die Apps: nichts anzupassen.

### Behoben

- **Ansage der Experimente** (`ablauf.js`, #90): Querstriche (`<span class="ov">`) werden wie in der Darstellung für Screenreader angesagt (mit #82 „x quer“); bisher fiel der Strich weg („Deine Vermutung: 4.“, „(111)“ statt (1̄1̄1)). Entitäten aus `esc()` erscheinen als Zeichen. Beim Wechsel des Modus wird die Live-Region geleert, und eine noch ausstehende Ansage entfällt. Für die Apps: nichts anzupassen.

## [0.13.0] - 2026-11-07

Erzeugte Experimente wie die Generatoren im Quiz. Für die Apps: nichts anzupassen; wer erzeugte Experimente anbietet, typisiert die Liste als `(Ablauf | Erzeugt)[]`.

### Neu

- **Erzeugte Experimente** (#92): Ein Ablauf kann statt fester `schritte` die Funktionen `params()` und `make(p)` haben, wie ein Generator im Quiz. Die Karte wählt den Parameter nach dem Vorrang des Quiz (nie gespielt, dann zuletzt falsch, dann die übrigen; nicht zweimal dieselbe Aufgabe hintereinander) und bietet am Ende „Neue Aufgabe“ an. Der Stand steht unter `<id>:<parameter>`, die Liste zeigt den zuletzt gespielten und markiert erzeugte Experimente mit ↻ (mit Text für Screenreader). `pruefeAblaeufe` prüft jede Variante und meldet neu auch eine id mit Doppelpunkt (alle Abläufe), „make ohne params“, fehlende und doppelte Parameter. `beiAbschluss` kommt auch nach „Neue Aufgabe“; stellt die App darin die Karte um, zeichnet die Karte nicht weiter. Neues Feld `variante` im Typ `Ablauf`. Neu der Typ `Erzeugt` (und `Experiment` = `Ablauf | Erzeugt`), `erzeugt`, `variante`, `schluessel`, `eintrag`, `zuletzt`, `waehleParameter`, Option `zufall` von `ablaufKarte`; `vorrang` in `quiz-core.js` (gemeinsam mit dem Quiz); Stil `.ablauf-neu`. Beispiel in der Vorlage, Leitfaden 5.3 nachgeführt. Für die Apps: nichts anzupassen; `Ablauf` behält seine `schritte`. Wer erzeugte Experimente anbietet, typisiert die Liste als `(Ablauf | Erzeugt)[]`.

### Behoben

- **Vorlage:** Der Tooltip von „Alle Einstellungen zurücksetzen“ nennt jetzt auch den Stand der Experimente (#95). Für die Apps: nichts anzupassen.

## [0.12.0] - 2026-11-07

Der Stand der Experimente wird wie im Quiz gespeichert. Für die Apps: in der Karte „Experimente“ `speicher: '<präfix>-experimente'` angeben.

### Neu

- **Stand der Experimente wie im Quiz** (#91): `ablaufKarte` speichert mit `speicher: '<präfix>-experimente'` je Experiment die Durchgänge und ob zuletzt alle Vermutungen zutrafen (Aufbau wie der Fortschritt im Quiz). Richtig heisst: Jede aufgelöste Vermutung auf dem Weg traf bei der Auflösung zu; ein Ablauf ohne Auflösung gilt nur als durchgespielt. Die Liste zeigt ✓ (zuletzt richtig) oder ○ (durchgespielt), mit Text für Screenreader, darunter eine Übersicht mit Legende und „Stand löschen“. Nach „Fertig“ liegt der Fokus auf dem beendeten Experiment, das Ergebnis wird angesagt. Vor jedem Schreiben wird neu gelesen, und ein anderer Tab aktualisiert die Liste (`storage`). Neu `ergebnis(stand)`, `standLesen`, `standSchreiben`. Stil `.ablauf-stand` in `css/app.css`; Vorlage mit `speicher: 'muster-experimente'`. Leitfaden 5.2 und 5.3 nachgeführt.

### Geändert

- **`ablaufKarte`:** Die Option `erledigt` entfällt (keine App nutzte sie); `listeHTML` nimmt statt einer Menge erledigter ids den Stand (`Fortschritt`). Für die Apps: in der Karte „Experimente“ `speicher: '<präfix>-experimente'` angeben.
- **„Alle Einstellungen zurücksetzen“** (`seite.js`) lässt neben dem Quiz auch `<präfix>-experimente` stehen.

### Behoben

- **Quiz-Fortschritt:** Ein gespeicherter Stand mit `fragen` als Liste statt Objekt wurde angenommen; danach wurde nichts mehr gespeichert. Er gilt jetzt als unbrauchbar (leerer Fortschritt). Für die Apps: nichts anzupassen.

## [0.11.0] - 2026-11-07

### Neu

- **Geführte Abläufe** (`js/ablauf.js`, #87): Lernexperimente in einem eigenen Abschnitt „Experimente“ der Seitenleiste und kurze Erste Schritte zur Bedienung (`liste: false`), mit derselben Mechanik. Je Experiment-Schritt Frage, Vermutung mit Auflösung, Handlung per Knopf (Link-Adresse oder Aktion der App), Beobachtung, Erklärung mit Link ins Skript und Vorher/Nachher (#69). Verzweigungen nach der Antwort für die geführte Bestimmung (manganite/plane-groups#38). `pruefeAblaeufe` prüft die Daten in den Tests der App (auch Modi, Anker im Skript, Erreichbarkeit). Bedienbar mit Tastatur und Screenreader: Fokus nach jedem Klick, bleibende Live-Region für Auflösung und Beobachtung. Die Hilfsklasse `.sr` (nur für Screenreader) steht jetzt in `css/base.css` statt in `css/quiz.css`. Stile in `css/app.css` (`.ablauf-…`), Muster in der Vorlage. Leitfaden Abschn. 5.3 nachgeführt. Für die Apps: Erste Schritte und Experimente umstellen (manganite/plane-groups#56, manganite/stereography#77); `lib/common/js/ablauf.js` in die Offline-Liste von `sw.js`.

### Geändert

- **Leitfaden 5.2:** Zahlen ausserhalb ihres Bereichs werden auf den nächsten gültigen Wert gesetzt statt durch den Startwert ersetzt (Entscheidung Thomas, 6.11.2026). Umlaufende Winkel (z. B. ein Azimut) werden in 0° bis unter 360° umgerechnet; eine ungültige Auswahl, die als Zahl gespeichert ist (z. B. eine Blickrichtung), wird durch den Startwert ersetzt. Für die Apps: plane-groups ersetzt sie noch durch den Startwert (manganite/plane-groups#98).
- **Leitfaden 9, Datendateien:** Eine einfache Suche nach Kennung (`find`, Fehler oder `null` bei unbekannter Kennung) ist in Datendateien erlaubt (Entscheidung Thomas, 6.11.2026). Für die Apps: nichts anzupassen, `ebenengruppe(id)`, `vorgabe(id)` und `exampleById(id)` bleiben.

## [0.10.0] - 2026-11-06

Moduswahl als vollständiges Tab-Muster (`modusTabs`), ein gemeinsamer Helfer `esc`, Leitfaden mit Regeln zu Link und Speicher, Rundlauf-Tests, HTML aus Zeichenketten und Barrierefreiheit. Für die Apps: Moduswahl umstellen (siehe „Hinzugefügt“), sonst nichts anzupassen.

### Hinzugefügt

- **Moduswahl als Tab-Muster** (#68, `js/seite.js`, `modusTabs(liste, inhalt)`): Pfeiltasten mit Umlauf, Pos1 und Ende, `aria-controls`, nur der gewählte Tab im Fokus-Ablauf; gemeinsames `role="tabpanel"`. Gesperrte Tabs werden übersprungen. Vorlage umgestellt. Unbekannte id in `markieren` ist ein Fehler; Tasten mit Alt, Strg oder Cmd bleiben dem Browser. **Für die Apps:** `<main>` um ein `<div class="layout" id="inhalt" role="tabpanel">` (das `<main>` bleibt Hauptlandmarke); `const modi = modusTabs(element('.tabs'), $('inhalt'))` vor dem ersten Moduswechsel; die eigenen `setAttribute('aria-selected', …)` durch `modi.markieren(id)` ersetzen, dort, wo jeder Moduswechsel durchläuft (auch aus Link oder Speicher), nicht nur im `click`.
- **`esc()`** (#64, `js/format.js`): ein gemeinsamer Helfer für Text und Attributwerte (& < > " '). `help.js` verwendet ihn statt einer eigenen Kopie; der Moodle-Export behält seine XML-Helfer (bytegleich).

### Geändert

- **Leitfaden:**
  - Abschn. 5.2: eine Prüfung für Link und Speicher (#63).
  - Neuer Abschn. 5.4 „Barrierefreiheit“ (#65, Tab-Muster #68).
  - Abschn. 9: Rundlauf-Tests (#63) und Regel für HTML aus Zeichenketten (#64).

## [0.9.0] - 2026-11-05

Quiz: Grenzen für erzeugte Fragen gelten streng, solange die gewählte Länge erreichbar ist; doppelte Schlüssel sind ein Fehler. Querstrich für Screenreader, Legende mobil, PDF-Umbruch, lokaler Server robust. Für die Apps: nichts anzupassen.

### Geändert

- **Quiz: Grenzen für erzeugte Fragen** (#61, `js/quiz-core.js`, `ziehen()`): höchstens 30 % je Generator und 50 % insgesamt, bezogen auf die tatsächliche Länge und abgerundet (bei 5 Fragen höchstens eine je Generator), solange die gewählte Länge damit erreichbar ist. Sonst gilt nur noch: nie mehr erzeugte als handgeschriebene Fragen, gleichmässig über die Generatoren verteilt. Bisher konnten ein verkürztes Quiz 50 % und ein Quiz mit 5 Fragen 40 % aus einem Generator enthalten. Kürzer als gewählt wird ein Quiz nur noch, wenn es weniger handgeschriebene Fragen gibt als die halbe gewählte Länge oder zu wenige erzeugte. Für die Apps: nichts anzupassen.
- **Leitfaden:** Abschn. 4 (Querstrich mit Alternativtext für Screenreader, mit Grenzen) und Abschn. 7 (Regel für erzeugte Fragen; Generator-Parameter nur auf einer Stufe, Frage-IDs eindeutig; Tests einer App rufen `kandidaten()` auch mit `{ entwurf: true }` auf).
- **Quiz: Schlüssel eindeutig** (#60, `kandidaten()`): Kommt ein Schlüssel doppelt vor (z. B. derselbe Parameter eines Generators auf zwei Stufen), bricht `kandidaten()` mit einem Fehler ab, statt den Fortschritt zweier Fragen zu vermischen. Für die Apps: nichts anzupassen, alle Generatoren erfüllen das (Tests der Apps grün).

### Behoben

- **Querstrich für Screenreader** (#66, `css/base.css`): Der Querstrich war nur gezeichnet; ein Screenreader las x̄ als „x“ und (1̄00) wie (100). Der Strich (`.ov::before`) hat jetzt den Alternativtext „−“. Darstellung und Moodle-Export unverändert; beim Kopieren und im PDF-Text fehlt das Minus wie bisher. Für die Apps: nichts anzupassen, sofern Querstriche mit `.ov` gesetzt sind.
- **Legende auf kleinen Bildschirmen** (#67, `css/app.css`): Sie war einzeilig und waagrecht scrollbar, mit ausgeblendeter Scrollleiste; was nicht sichtbar war, liess sich kaum entdecken. Jetzt bricht sie um. Für die Apps: nichts anzupassen.
- **PDF: Abbildungen über zwei Reihen** (#47, `tools/skript-pdf.mjs`): Zwei Reihen derselben Abbildung und ihre gemeinsame Anmerkung werden nicht mehr getrennt (`break-before: avoid`). plane-groups: Abb. 7.3 und 7.5 je auf einer Seite, Seitenzahl gleich (79), dafür endet S. 70 früher; stereography: unverändert.
- **Lokaler Server** (#62, `tools/server.mjs`): Eine ungültig kodierte Adresse (z. B. `/%ZZ`) beendete den Server; jetzt Antwort 400.

## [0.8.1] - 2026-11-05

Gewählte Knöpfe behalten beim Überfahren ihren Rand; Vorlage mit Werkzeugleiste. Für die Apps: nichts anzupassen.

### Hinzugefügt

- **Vorlage:** Tafel A hat eine Werkzeugleiste mit drei Werkzeugen, die sich ausschliessen; Werkzeug 3 ist als Beispiel gesperrt, der Grund steht in der Legende (Leitfaden Abschn. 5.2).

### Behoben

- **Gewählte Knöpfe beim Überfahren** (`css/app.css`): Die Hover-Regel aus 0.8.0 (`.tools button:hover:not(:disabled)`) war stärker als `.tools button[aria-pressed="true"]`; ein gewähltes Werkzeug oder die Lupe bekam beim Überfahren einen grauen statt eines akzentfarbenen Rands (plane-groups seit der Übernahme von 0.8.0). Jetzt `.tools button:enabled:not([aria-pressed="true"]):hover`, unabhängig von der Reihenfolge der Regeln. Für die Apps: nichts anzupassen.

## [0.8.0] - 2026-11-05

Gewählte und gesperrte Knöpfe gemeinsam im CSS, Leitfaden unterscheidet Werkzeuge von Schaltern. Für die Apps: eigene Regeln für gewählte und gesperrte Knöpfe aus dem `<style>` entfernen (siehe „Hinzugefügt“); sonst nichts anzupassen.

### Hinzugefügt

- **Gewählte und gesperrte Knöpfe** (#53) in `css/app.css`: `.tools button[aria-pressed="true"]` in der Akzentfarbe, `.tools button:disabled` und `.seg button:disabled` blass mit Zeiger „not-allowed“ (Leitfaden Abschn. 5.2). Bisher hatten gesperrte Knöpfe keinen eigenen Stil und sahen aktiv aus. Für die Apps: eigene Regeln dafür aus dem `<style>` entfernen (plane-groups: `.panel-head .tools button:disabled, .seg button:disabled` und `.panel-head .tools button[aria-pressed="true"]`; `.tabs button:disabled` bleibt); stereography hat keine gesperrten Knöpfe dieser Art, dort ändert sich nichts.

### Geändert

- **Leitfaden Abschn. 5.2:** Werkzeuge (Knöpfe einer Tafel, deren einziger Zweck die Art der Eingabe ist, z. B. Zeichnen, Radieren, Zone, Winkel) schliessen sich wie eine Auswahl aus und werden abgewählt, wenn ein anderes Werkzeug oder eine andere Funktion sie ausschliesst; ausgeschlossen sind sie sichtbar gesperrt, mit Grund bei der Tafel; in einem Modus ohne sie fehlen sie. Schalter, auch Knöpfe für die Ansicht wie die Lupe, bleiben „gesperrt, nicht abgewählt“. Für die Apps: nichts anzupassen (plane-groups setzt es so um; in stereography schliessen sich Zone und Winkel aus, Zone fehlt im Punktgruppenmodus). Sichtbare Sperre im gemeinsamen CSS: siehe „Hinzugefügt“.

## [0.7.0] - 2026-11-05

„Alle Einstellungen zurücksetzen“ gemeinsam, PDF des Skripts ohne geteilte Bildraster. Für die Apps: den Knopf nach Leitfaden Abschn. 5.2 einrichten und `alleEinstellungenZuruecksetzen('<präfix>')` aufrufen.

### Hinzugefügt

- **„Alle Einstellungen zurücksetzen“** (#48): `alleEinstellungenZuruecksetzen(praefix)` in `js/seite.js` löscht alle Einträge der App im Speicher des Browsers ausser denen des Quiz (auch nochmals bei `pagehide`) und lädt die Seite ohne Hash neu. Die Vorlage hat den Knopf. Umsetzung in den Apps (Ort, ID, Präfix): Leitfaden Abschn. 5.2. In plane-groups ändert sich damit das Verhalten (Neuladen; auch offene Abschnitte und Tafel am Telefon werden zurückgesetzt), in stereography nicht.

### Behoben

- **PDF des Skripts** (#43): Ein Raster aus kleinen Abbildungen (`.fig-grid5`) wird nicht mehr über einen Seitenumbruch verteilt. In plane-groups stand Abb. 2.3 bisher auf zwei Seiten (jetzt eine Seite mehr, 79 statt 78; Abb. 5.1 ist höher als eine Seite und beginnt jetzt auf einer neuen), in der Vorlage Abb. 1.6; stereography unverändert.

## [0.6.0] - 2026-11-05

Anordnung der Tafeln gemeinsam in `css/app.css` und die Vorlage als vollständige Musterseite. Für die Apps: die eigenen Regeln für die Anordnung aus dem `<style>` von `index.html` entfernen; Tafeln heissen `.p-a`/`.p-b`, der Umschalter setzt `data-fig="a"`/`"b"` (siehe „Geändert“). Sonst ändert sich zur Laufzeit nichts.

### Hinzugefügt

- **Vorlage als Musterseite** (#7): Das Skript der Vorlage zeigt jetzt alle gemeinsamen Formen für Abbildungen (`fig-row`, `fig-row3`, `fig-cols`, `fig-grid5`, `fig-narrow`, `fig-note`), eine Abbildung mit Regler (`slider`, im PDF als fester Zustand), Formel (`formel`), Schema (`schema`), Tabelle mit Unterschrift (`tab`, `tabwrap`, `tab-wrap`, `caption`), einen Vertiefungsabschnitt (Etikett auch im Inhaltsverzeichnis), Lernziele zur Vertiefung (`.box > h5`) und einen Querstrich (`ov`). Leitfaden Abschn. 6: Regel zu den Nummern von Abbildungen und Tabellen, wie in den Apps.

### Geändert

- **Anordnung der Tafeln in `css/app.css`** (#6): `.layout`, `.figs`, `.p-a`, `.p-b`, `.info` und der Umschalter auf dem Telefon (`body[data-fig="a"|"b"]`) stehen jetzt gemeinsam, wie sie in beiden Apps und der Vorlage gleich standen. Für die Apps: die eigenen Regeln dafür aus dem `<style>` von `index.html` entfernen; Tafeln heissen `.p-a`/`.p-b`, der Umschalter setzt `data-fig="a"`/`"b"`. Eine App mit anderer Anordnung überschreibt die Regeln samt Umbrüchen (Leitfaden Abschn. 5.1). Ohne JavaScript zeigt das Telefon beide Tafeln, wenn `<body>` kein `data-fig` hat; die Vorlage setzt `data-fig="a"`.

### Entfernt

- **Ungenutzte Klassen** `narrow-only`, `wide-only` (`css/app.css`) und `.toc .todo` (`css/skript.css`): in keiner App und nicht in der Vorlage verwendet.

### Behoben

- **Unterschrift einer Tabelle** (`.tab caption`): nie breiter als der Rahmen (`.tabwrap`); auf dem Telefon lief sie mit der Tabelle aus dem Bild. Keine App nutzt bisher `caption`; Skript und PDF der Apps unverändert (nachgeprüft).

## [0.5.0] - 2026-11-04

Geprüfte Helfer für Elemente der Seite in `js/seite.js` und Leitfaden zur Kennzeichnung der Typen in Datendateien. Für die Apps: Die Quiz-Seite meldet ein fehlendes Element oder eines der falschen Art jetzt beim ersten Zugriff mit der ID, das Skript Elemente der falschen Art mit dem Selektor; beim Übernehmen die eigenen Kopien der Helfer durch die gemeinsamen ersetzen (Leitfaden Abschn. 9).

### Hinzugefügt

- **`js/seite.js`: geprüfte Helfer für Elemente der Seite** (#30): `nachId(id, Art)` und die Kurzformen `$`, `eingabe`, `auswahl`, `knopf`, `abschnitt`, `grafik`, dazu `element(sel, Art)` und `elemente(sel, Art)` für Selektoren (ohne Art: HTML-Element; `elemente` gibt eine Liste zurück, auch eine leere). Sie werfen einen Fehler mit der ID bzw. dem Selektor, wenn das Element fehlt oder eine andere Art hat. Test `tests/seite.test.mjs`. Regel im Leitfaden Abschn. 9.
- **`vorlagen/app/.github/pull_request_template.md`:** PR-Vorlage für neue Apps, mit dem Punkt „Review durch einen unabhängigen Agenten“; derselbe Punkt in der PR-Vorlage dieses Repositorys.

### Geändert

- **`js/quiz-seite.js`, `js/skript-kern.js`** und die Vorlage (`vorlagen/app/js/main.js`, `skript.js`) nutzen die Helfer aus `seite.js` statt eigener Umwandlungen; in der Vorlage sind die Knöpfe der Ersten Schritte jetzt Pflicht (vorher still übergangen, wenn sie fehlten). Für die Apps: Fehlt ein Element der Quiz-Seite oder hat es eine andere Art, meldet das Quiz jetzt beim ersten Zugriff einen Fehler mit der ID. Beim Übernehmen die eigenen Kopien der Helfer durch die gemeinsamen ersetzen (Leitfaden Abschn. 9).
- **Leitfaden** Abschn. 9: Die Übergangsregel mit `// @ts-nocheck` entfällt, alle Dateien in `js/`, `tools/` und `tests/` sind strikt typisiert (in common und beiden Apps umgesetzt). Abschn. 10, Schritt 6: Die PR-Vorlage kommt mit der Vorlage. Begründungen zu Hilfeseite und ESLint stehen jetzt in `CLAUDE.md`, Abschnitt „Entscheidungen der Familie“.
- **Leitfaden** Abschn. 9: In Datendateien ist eine Kennzeichnung der Typen erlaubt, als reine Typangabe ohne Laufzeitcode, je Tabelle einmal. Begründung in `CLAUDE.md`, „Entscheidungen der Familie“.

## [0.4.0] - 2026-11-04

ESLint als neue Prüfung `lint` (gemeinsame Regeln in `tools/eslint-basis.mjs`) und Leitfaden zu den „Erste Schritte“ je Modus und zur Hilfeseite. Für die Apps ändert sich zur Laufzeit nichts; beim Übernehmen muss eine App `eslint.config.mjs` anlegen und den Job `lint` einrichten (siehe „Hinzugefügt“).

### Hinzugefügt

- **ESLint** (empfohlene Regeln) als CI-Job `lint` (#27): gemeinsame Regeln in `tools/eslint-basis.mjs`, `eslint.config.mjs` in common und in der Vorlage, Job `lint` auch in der Vorlage. Die Pakete für ESLint werden auch im Job `typen` installiert, damit `tsc` die Konfiguration prüft. Eine App muss beim Übernehmen `eslint.config.mjs` anlegen, die Jobs `typen` und `lint` wie in der Vorlage einrichten und ihre Befunde beheben; Thomas ergänzt `lint` in der Regel „main schützen“.
- **Leitfaden** Abschn. 9: Regel zu ESLint; Abschn. 10: Prüfung `lint` in der Regel „main schützen“.

### Geändert

- **Leitfaden** Abschn. 5.1 und 5.3: Erste Schritte je Modus, nur beim ersten Aufruf eines Modus; neu eine Hilfeseite `hilfe.html` mit Anleitungen nach Aufgaben, „?“ führt dorthin. Die Regel „keine ausführlichen Erklärseiten in der App“ entfällt (Issue #24).
- **`tools/skript-pdf.mjs`:** `anzahl` ohne unnötigen Startwert (Befund von ESLint, Verhalten gleich).
- **Vorlage, `tools/moodle-export.mjs`:** ungenutzter Parameter als `_angabe` gekennzeichnet.

## [0.3.1] - 2026-11-04

Leitfaden („Daten getrennt vom Code“, Ausnahmen von der Typprüfung) und eine kleine Korrektur an den Typen des Quiz. Für die Apps ändert sich zur Laufzeit nichts.

### Hinzugefügt

- **Leitfaden** Abschn. 7: Fragenbank als ES-Modul mit Begründung; sie enthält nur Literale und reine Formatierungshelfer, berechnete Fragen gehören in die Generatoren.
- **Leitfaden** Abschn. 9: Grundsatz „Daten getrennt vom Code“ für alle fachlichen Inhalte und Texte (Datendateien als ES-Module); Abschn. 7 verweist für die Fragenbank darauf.

### Geändert

- **`js/quiz-core.js`:** Im Typ `Frageinhalt` ist `pruefung.art` freiwillig, wie es `fragenliste/extract.mjs` schon behandelt (ein Generator in plane-groups liefert Prüfangaben ohne `art`).
- **Leitfaden** Abschn. 9: Ausnahmen von der Typprüfung während der Umstellung einer App als `// @ts-nocheck` am Dateianfang (statt in der `tsconfig.json`), damit neue Dateien von selbst geprüft werden.

## [0.3.0] - 2026-11-04

Typprüfung mit TypeScript über JSDoc-Typen (Issue #19, Schritt 1). Am Verhalten ändert sich nichts. Eine App muss beim Übernehmen `lib/common/js/typen.js` in die Offline-Liste von `sw.js` aufnehmen.

### Hinzugefügt

- **`js/typen.js`:** gemeinsame Typen ohne Laufzeitcode: `Vec2`, `Vec3`, `Mat2`, `Mat3` und gekennzeichnete Typen `Richtung`, `Normale`, `Grad`, `Bogenmass`, `Fraktional<V>`, `Kartesisch<V>`. `tests/typen.typen.js` belegt, dass Vertauschungen gemeldet werden.
- **Typen des Quiz** in `js/quiz-core.js` (`Frage`, `Frageinhalt`, `Generator`, `Kapitel`, `Kandidat`, `Fortschritt` u. a.), für die Fragenbanken der Apps; Typen der Hilfen (`Abschnitt`, `Hilfetexte`) in `js/help.js`.
- **`tsconfig.json`** und CI-Job `typen` (TypeScript 7.0.2, strikt): `js/`, `tools/`, `tests/`, `fragenliste/` und die Vorlage.
- **Vorlage:** `tsconfig.json`, Job `typen` in `ci.yml`, `typen.js` in der Offline-Liste; die Dateien der Muster-App sind strikt typisiert.
- **Leitfaden** Abschn. 9: Regel zur Typprüfung; Abschn. 10: Prüfung `typen` in der Regel „main schützen“.

### Geändert

- **Alle Dateien in `js/` und `tools/`** sind mit JSDoc strikt typisiert. Wo die Typprüfung `null` nicht ausschliessen kann, stehen Umwandlungen oder Abfragen, die das Verhalten nicht ändern.
- **`tests/quiz-core.test.mjs`:** Parameter des Test-Generators als Zeichenketten, wie in den Apps.
- **`vorlagen/app/README.md`:** Abschnitt „Links auf Ansichten“ heisst „Link-Adressen“, wie im Leitfaden.

## [0.2.0] - 2026-11-04

Arbeitsbereich mit allen Repositories, gemeinsamer GitHub-Auftritt (README-Gliederung, SECURITY, Vorlagen für Issues, CodeQL) und zwei Korrekturen aus CodeQL, die die Apps betreffen: Maskierung in `help.js` und im Moodle-Export. Für die Apps ändert sich an der Schnittstelle nichts.

### Hinzugefügt

- **`kristallographie.code-workspace`:** VS-Code-Arbeitsbereich mit allen Repositories der Familie; Kopien des gemeinsamen Codes in den Apps sind darin schreibgeschützt.
- **Vorlagen:** `vorlagen/app/README.md` mit der gemeinsamen Gliederung der READMEs (wie in der App „Stereographische Projektion“), `SECURITY.md`, Vorlagen für Issues (Fehler, fachlicher Hinweis, Vorschlag), Kurzfassung und Stichwörter in `CITATION.cff`.
- **Leitfaden:** GitHub-Auftritt und Einstellungen der Repositories (Abschn. 9 und 10); jedes README nennt im Abschnitt „Entstehung“, dass das Projekt mit Hilfe von Claude Code entstanden ist.
- **`SECURITY.md`** und Vorlagen für Issues auch in diesem Repository.
- **CodeQL** in der erweiterten Einrichtung (`.github/workflows/codeql.yml`, `.github/codeql/codeql-config.yml`), ohne Tests; dieselben Dateien für die Apps in `vorlagen/app/` (ohne Tests und die Kopie der gemeinsamen Dateien).
- **`tests/moodle.test.mjs`:** Maskierung im Moodle-Export.
- **`tools/server.mjs`:** Ordner liefern ihre `index.html` (ohne Schrägstrich am Ende Umleitung). Direkt gestartet (`node tools/server.mjs [ordner] [port]`) bedient der Server den Arbeitsordner wie GitHub Pages, Standard Port 8000.

### Behoben

- **`tools/moodle.mjs`:** Alternativtexte von Bildern (`alt="…"`) maskierten keine doppelten Anführungszeichen; ein solcher Text hätte das Attribut im Moodle-XML abgebrochen. Neu `attrEsc` (Befund von CodeQL).
- **`js/help.js`:** In den ⓘ-Erklärungen wurde der Text eines Bedienelements als HTML wieder eingesetzt; ein `<` oder `&` darin wäre als Markup gelesen worden. Er wird jetzt maskiert (Befund von CodeQL).
- **Fragenliste:** Kennungen und Kurznamen der Apps in Filterknöpfen und Kapitelauswahl maskiert.

## [0.1.1] - 2026-10-30

### Behoben

- **`tools/server.mjs`:** Die Prüfung, ob eine angefragte Datei im Ordner liegt, verglich nur den Anfang des Pfads. Eine Anfrage wie `/%5c../app-privat/datei` konnte so eine Datei aus einem Nachbarordner mit gleichem Namensanfang liefern. Jetzt zählt der relative Pfad (Hinweis aus dem Code-Review in manganite/stereography#44). Der Server läuft nur lokal für die PDF-Erzeugung; neuer Test `tests/server.test.mjs`.

## [0.1.0] - 2026-10-30

Erste Fassung, herausgelöst aus der App „Stereographische Projektion“ (v1.10.0). Die App sieht mit diesen Dateien genau so aus wie vorher.

### Hinzugefügt

- **Stile:** `css/base.css` (Farben hell/dunkel mit den Farben der Symmetrie, Schriften, Typografie, Kopfzeile), `css/app.css` (Werkbank: Seitenleiste, Karten, Bedienelemente, Abschnitte, Tafeln, Legende, Kenndaten, Erste Schritte, Hilfen, Telefon und Touch), `css/skript.css` (Inhaltsverzeichnis, Kästen, Vertiefungen, Abbildungsrahmen, Tabellen), `css/quiz.css`.
- **Schriften:** IBM Plex Sans und Mono, Source Serif 4.
- **Module:** `format.js` (HM-Symbole, Indizes), `help.js` (Tooltips und ⓘ-Erklärungen; Texte von der App), `quiz-core.js` (Quiz-Logik; Kapitel und Speichername von der App), `quiz-seite.js` (Quiz-Seite, `initQuiz`), `skript-kern.js` (Inhaltsverzeichnis, „In der App öffnen“, Nachladen, Querstriche), `seite.js` (Versionsnummer, Offline-Betrieb).
- **Werkzeuge:** `sync.mjs` und `check.mjs` (Kopie mit fester Version in einer App), `moodle.mjs` (Moodle-XML), `skript-pdf.mjs` (Skript als PDF), `server.mjs`.
- **Vorlagen** für eine neue App, **Leitfaden** für die App-Familie.

[Unreleased]: https://github.com/manganite/crystallography-common/compare/v0.28.0...HEAD
[0.28.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.28.0
[0.27.1]: https://github.com/manganite/crystallography-common/releases/tag/v0.27.1
[0.27.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.27.0
[0.26.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.26.0
[0.25.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.25.0
[0.24.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.24.0
[0.23.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.23.0
[0.22.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.22.0
[0.21.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.21.0
[0.20.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.20.0
[0.19.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.19.0
[0.18.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.18.0
[0.17.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.17.0
[0.16.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.16.0
[0.15.1]: https://github.com/manganite/crystallography-common/releases/tag/v0.15.1
[0.15.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.15.0
[0.14.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.14.0
[0.13.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.13.0
[0.12.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.12.0
[0.11.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.11.0
[0.10.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.10.0
[0.9.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.9.0
[0.8.1]: https://github.com/manganite/crystallography-common/releases/tag/v0.8.1
[0.8.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.8.0
[0.7.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.7.0
[0.6.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.6.0
[0.5.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.5.0
[0.4.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.4.0
[0.3.1]: https://github.com/manganite/crystallography-common/releases/tag/v0.3.1
[0.3.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.3.0
[0.2.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.2.0
[0.1.1]: https://github.com/manganite/crystallography-common/releases/tag/v0.1.1
[0.1.0]: https://github.com/manganite/crystallography-common/releases/tag/v0.1.0
