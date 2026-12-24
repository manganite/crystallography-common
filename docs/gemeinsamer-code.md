# Gemeinsamer Code und Rechenkern

Lesen vor einer Änderung am gemeinsamen Code und vor einer Übernahme in eine App.

## Gemeinsamer Code: Ablauf einer Änderung

1. Änderung hier in `crystallography-common` (Branch, PR, Tests). Nie in `lib/common/` oder
   `tools/common/` einer App.
2. Release von common: Version in `js/version.js` und CHANGELOG, Release-PR, nach dem Merge der Tag
   (`docs/git-releases.md`).
3. Je App ein PR: `git checkout vX.Y.Z` in common, dann in der App
   `node tools/common/sync.mjs ../crystallography-common`; Tests der App laufen lassen
   (`tests/common.test.mjs` prüft die Kopie gegen das Manifest). Dazu eine Zeile im CHANGELOG der App:
   „**Gemeinsame Grundlage** auf crystallography-common vX.Y.Z: …“, unter „Geändert“, bei einer reinen
   Behebung unter „Behoben“. Übernommen wird nur, wenn kein offener PR der App dieselben Dateien berührt wie die
   Übernahme; `CHANGELOG.md` zählt dabei nicht. Einen Konflikt dort löst der PR, der später gemergt wird (Branch
   auf `main` nachführen). Thomas, 9.11.2026: sonst müsste jede Übernahme warten, weil fast jeder PR eine Zeile
   unter „Unreleased“ ergänzt.
4. Je App über einen Release-PR veröffentlichen, wenn Thomas das will.

**Rechenkern symcrys übernehmen** (README, „Rechenkern symcrys“): nach einem Release von symcrys (Tag und npm gibt
Thomas frei) je App ein PR mit `node tools/common/sync.mjs --kern <symcrys-X.Y.Z.tgz>` und den Tests der App; im
CHANGELOG der App „**Rechenkern** auf symcrys vX.Y.Z: …“ unter „Geändert“. Neue `.js` und `.wasm` in `lib/kern/`
kommen in die Offline-Liste von `sw.js`, entfallene heraus; `.d.ts`, `MANIFEST.json` und `LICENSE.txt` nicht. Die App
braucht dafür common ab v0.26.0. Was der App an symcrys fehlt, wird ein Issue in symcrys, nicht eine Rechnung in der
App. Ebenso werden Probleme, die bei der Arbeit an den Apps an symcrys auffallen, und Ideen für neue Funktionen dort
als Issue festgehalten, damit sie in symcrys behoben bzw. umgesetzt werden können (Thomas, 24.12.2026).

Bei einem Umbau ohne sichtbare Änderung (z. B. Umzug auf common, Stereo-App v1.11.0) vorher und nachher
vergleichen: berechnete Stile inkl. `::before`/`::after` und die Lage aller Elemente in allen Ansichten
mit Playwright, dazu Skript-PDF (Text) und Moodle-Export (bytegleich). Eigenschaften vor dem Hashen
sortieren (Reihenfolge variiert zwischen Browserstarts); einige Pixel Abweichung in WebGL-Ansichten
treten auch beim Wiederholen auf.
