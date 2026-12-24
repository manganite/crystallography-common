# Quiz-Freigabe und Vorschau

Lesen vor Arbeit an Quizfragen und vor dem Veröffentlichen einer Vorschau.

## Quiz: Prüfung und Rückmeldungen

Eine gemeinsame **Fragenliste** für alle Apps: Artifact https://claude.ai/artifact/YJBVwk6njpoyi48nPMUowt
(Speicher `befunde` und `rueckmeldungen`, Dokument je Frage bzw. Generator mit Schlüssel `<app>:<id>`,
z. B. `plane-groups:gl-2-03`). Filter nach App, Kapitel, Stufe, Status und offenen Punkten.

- Nur Thomas gibt Fragen frei: Urteil „In Ordnung“ bei einem Entwurf (`befunde`: `urteil`
  ok|aendern|offen, `notiz`, `zeit`). Danach setzt Claude in der Fragenbank `status: 'geprüft'`.
- Jede neue oder geänderte Frage geht auf `status: 'entwurf'` und in `befunde` auf `urteil: 'offen'`
  mit Notiz „Claude: …“ (was geändert, warum).
- Rückmeldungen zu geprüften Fragen stehen in `rueckmeldungen` (`notiz`, `von`, `stand` neu|erledigt,
  `antwort`, `zeit`). Nach dem Einarbeiten `stand: erledigt` und in `antwort`, was geändert wurde.
- Neu erzeugen, sobald sich Fragen geändert haben: im Arbeitsbereich mit allen Apps
  `node fragenliste/extract.mjs`, dann `fragenliste/fragenliste.html` mit der Adresse oben als `url`
  veröffentlichen (Fähigkeit `db` bleibt erhalten). Jede App liefert ihre Fragen über
  `tools/quiz-quelle.mjs`; eine neue App ergänzt die Liste der Ordner in `extract.mjs`.

## Vorschau einer App (nicht öffentlich)

Je App ein Artifact mit App, Skript, Quiz und `skript.pdf`; die Adresse steht in der `GUIDE.md` der App.
Beim Neuveröffentlichen die Adresse als `url` angeben und die geänderten Dateien in `files` aufführen
(Dateien wie in der Offline-Liste von `sw.js`); `skript.pdf` vorher mit `node tools/skript-pdf.mjs`
erzeugen (in `.gitignore`).
Geändert heisst: gegenüber der Vorschau, nicht nur gegenüber dem letzten PR. Vorher die Dateien der Vorschau
(`action: list`, `scope: files`) mit dem Arbeitsstand vergleichen; sonst fehlt z. B. eine inzwischen gemergte
Änderung, ein Import schlägt fehl und die App zeigt nur leere Tafeln (plane-groups, 7.11.2026). Danach die
Vorschau im Browser öffnen, bevor sie Thomas gezeigt wird.
