# App-Familie Kristallographie

Gemeinsame Grundlage der Lern-Apps zur Kristallographie (`stereography`, `plane-groups`, weitere); alles
Weitere in [README.md](README.md). Diese Datei gilt für `crystallography-common` und alle Apps; jede App hat
zusätzlich eine eigene `AGENTS.md`. Aufbau nach dem Projektstandard
[manganite/.github](https://github.com/manganite/.github).

## Befehle

- Tests: `node --test tests/*.test.mjs`; im Browser: `node --test tests/browser/*.test.mjs` (Playwright)
- Typen und Lint: `npx tsc -p .`, `npx eslint .` (Pakete und Vorlage: README, „Entwicklung“)
- Arbeitsordner wie GitHub Pages bedienen: `node crystallography-common/tools/server.mjs`

## Regeln, die immer gelten

- Gespräch und Repository auf Deutsch in Schweizer Schreibung (ss), auch Kommentare, Commits, CHANGELOG und
  README; auch die Bezeichner im Code sind deutsch.
- Bei Unklarem nachfragen, nicht raten; Nichtwissen zugeben. Präzise, auf das Wesentliche beschränkt,
  nachprüfbar. Zielführende Vorschläge sind erwünscht.
- Thomas ist Fachautor und gibt Skript und Quiz fachlich frei.
- Nie auf `main` committen: Branch, dann Pull Request. **Mergen, Releases, Tags und Veröffentlichen nur auf
  Thomas' ausdrückliches OK.** Den Schutz von `main` als Admin nur auf seine Anweisung übergehen.
- Neue Laufzeit-Abhängigkeit nur mit Thomas' Einverständnis. Die Apps sind statisch, ohne Build-Schritt.
- Die Kopien `lib/common/`, `tools/common/` und `lib/kern/` in den Apps nie von Hand ändern.
- Berechnungen, die symcrys kann, macht keine App selbst; was symcrys fehlt, wird ein Issue dort.
- Jede fachliche Aussage hat eine Quelle. Keine Abbildungen aus Büchern oder Folien. Die Apps sind ohne die
  Vorlesung verständlich.
- Die Repositories sind öffentlich: nichts Privates. Die Apps geben zur Laufzeit keine Daten an Dritte und laden
  keine externen Schriften oder Skripte.
- `symcrys` und `birss-app` sind eigene Projekte mit eigenen Regeln (dort `AGENTS.md`); für sie gelten weder
  diese Datei noch der Leitfaden.

## Jede Art von Information hat genau einen Ort

| Was | Wo |
|---|---|
| Regeln für Inhalt, Gestaltung, Skript, Quiz, Technik (alle Apps) | `LEITFADEN.md` (common) |
| Befehle, immer gültige Regeln, Verweise | `AGENTS.md` (common bzw. App) |
| Verbindliche Regeln einer App | `GUIDE.md` der App |
| Abläufe und ihre Fallstricke, Literatur, Arbeitsbereich | `docs/` von common |
| Aufbau, Link-Adressen, Werkzeuge, Release-Ablauf | `README.md` |
| Offene Aufgaben, Ideen, Fragen, Stand laufender Arbeit | Issues des betroffenen Repos; Grösseres als epic-Issue |
| Reihenfolge der offenen Arbeit über alle Repos | Issue #74 „Fahrplan der App-Familie“ |
| Gründe für Entscheidungen | das Issue oder der Pull Request |
| Konzepte (Begründungen, Entwürfe) | `docs/`; nach der Umsetzung mit Statuskopf (was umgesetzt, was überholt, wo es jetzt steht) und nicht mehr nachgeführt |
| Änderungen je Version | `CHANGELOG.md` |

- Keine TODO-, STATUS- oder BACKLOG-Dateien.
- Ändert ein PR eine Regel, Konvention oder einen Ablauf, wird die betroffene Datei **im selben PR**
  nachgeführt. Die Regeldateien nennen, was gilt, nicht die Vorgeschichte.
- Steht etwas an seinem Ort, wird anderswo nur darauf verwiesen. Wird ein Issue erledigt, verschwindet der
  Verweis im selben PR.
- Gründe bis 24.12.2026: `docs/entscheidungen-bis-2026-12.md` (Archiv). Bei Widerspruch zu einem Konzept oder
  Archiv gelten die Regeln.

## Bei Bedarf lesen

| Vor | Lesen |
|---|---|
| jeder Änderung an Code, Oberfläche, Skript, Quiz, Hilfe oder Technik | [`LEITFADEN.md`](LEITFADEN.md) |
| Arbeit an einer App | deren `AGENTS.md` und `GUIDE.md` |
| Pull Request, Merge, Release, CI | [`docs/git-releases.md`](docs/git-releases.md) |
| Änderung am gemeinsamen Code, Übernahme in eine App, symcrys übernehmen | [`docs/gemeinsamer-code.md`](docs/gemeinsamer-code.md) |
| Quizfragen, Vorschau einer App | [`docs/quiz-vorschau.md`](docs/quiz-vorschau.md) |
| dem Zitieren einer Quelle, Fachfragen | [`docs/literatur.md`](docs/literatur.md) |
| dem Einrichten einer Umgebung | [`docs/arbeitsbereich.md`](docs/arbeitsbereich.md) |
| Arbeit in einer Cloud-Sitzung (claude.ai) | [`docs/cloud.md`](docs/cloud.md) |
| einer neuen App | `LEITFADEN.md` Abschn. 10, [`vorlagen/README.md`](vorlagen/README.md) |

## Arbeitsweise

- Ein Issue mit Label `idea` ist nicht beauftragt: Umsetzen nur auf Thomas' Wort.
- Eine Frage, die Plan, Regel, Konvention oder Entwurf ändert, geht vor der Arbeit mit Optionen und
  Empfehlung an Thomas.
- Ein PR, ein Punkt. Was unterwegs auffällt, wird ein Issue.

## Review

Im Zweifel die höhere Stufe. Geprüft wird die Änderung (`git diff main...HEAD`), nicht das Projekt; was
schon da war, wird ein Issue. Ein Folge-Review beginnt beim zuletzt geprüften Commit, im PR notiert.

| Stufe | Was | Prüfung |
|---|---|---|
| Ohne | Tippfehler, Formulierungen, Abhängigkeits-Patches | nur CI |
| Normal | übriger Code, Funktionen, Fehlerbehebungen, Tests | ein Review des Diffs (`/code-review medium`) |
| Gründlich | Rechenergebnisse; Link-Adressen, Speicher, Lernstand; fachliche Aussagen in Skript, Quiz und Hilfe; Regeln; Schnittstellen des gemeinsamen Codes; Releases, Workflows, Deploy; Löschen oder Verschieben von Inhalten | unabhängiger Agent, der nur Repo, Branch und Zweck kennt, oder `/code-review high` |

Befunde nachprüfen, beheben oder begründen und im PR festhalten. **Kein Review durch Claude Code in GitHub
Actions** (Kosten nicht kalkulierbar).
