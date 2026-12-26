# Git, PRs und Releases

Lesen vor einem Pull Request, Merge oder Release. Die Review-Stufen stehen in `AGENTS.md`.

- Jede Änderung auf einem eigenen Branch, dann PR nach `main`. CI (`test`, `typen`, `lint`, in common auch `browser` und `webkit`, in Apps auch `pdf`)
  abwarten, das Review (nächster Punkt) einholen, Befunde prüfen und beantworten, dann Bericht an Thomas.
  `webkit` ist in der Regel „main schützen“ nicht Pflicht; ein rotes Ergebnis wird trotzdem wie jedes andere
  behandelt.
- **Review** nach den Stufen in `AGENTS.md`, vor dem Bericht an Thomas. Der unabhängige Agent einer gründlichen
  Prüfung bekommt nur Repo, Branch und Zweck des PR, nicht die Begründungen der Sitzung, und prüft den Diff:
  Fehler, Randfälle, Widersprüche zu den Regeln (`AGENTS.md`, `GUIDE.md`, `LEITFADEN.md`), fachliche Aussagen
  gegen Code und Quellen. Stufe, zuletzt geprüfter Commit, Befunde und was daraus wurde stehen im PR
  (Abschnitt „Review“ der PR-Vorlage) und im Bericht. Ein Copilot-Review wird gleich behandelt, aber nicht
  abgewartet.
- **Playwright in der CI ohne apt** (`npx playwright install` ohne `--with-deps`): Die Bibliotheken bringt das Image
  Ubuntu 24.04 mit. Beim Wechsel des Images oder der Version von Playwright neu prüfen.
- **Mergen nur auf ausdrückliches OK von Thomas.**
- **Einstellungen der Repos** (Regel „main schützen“, CodeQL in der erweiterten Einrichtung, About,
  Vorschaubild): `LEITFADEN.md` Abschn. 9. Den Schutz von `main` als Admin übergehen nur auf Thomas'
  Anweisung.
- **Release-Ablauf** (Release-PR, Tag, Workflows): README der App, Abschnitt „Versionen und
  Releases“. Unterschiede in common: README, Abschnitt „Entwicklung“. In den Apps prüft
  `tests/release.test.mjs` `js/version.js`, `sw.js`, CHANGELOG und `CITATION.cff` (mit Datum); in common prüft
  `tests/sync.test.mjs` Version und CHANGELOG.
- **Wer die Release-Arbeit macht, setzt auch den Tag** (Vorgabe Thomas, 4.11.2026): in einer
  Cloud-Sitzung Thomas von Hand, weil dort der Tag-Push scheitert; in Claude Code lokal Claude Code,
  erst nach Thomas' Freigabe des Release und dem Merge des Release-PR. Vorher prüfen, dass
  `origin/main` der Release-PR ist (der erste Tag v1.4.0 der Stereo-App zeigte auf den Commit davor),
  danach, dass `release.yml` (in Apps auch `deploy.yml`) grün ist (scheitert der Deploy beim Laden des Artefakts: README der App, „Versionen und Releases“, #142).
- **Commits und Tags mit der Noreply-Adresse:** global steht Thomas' private Adresse, GitHub lehnt den
  Push sonst ab (GH007). Deshalb in jedem Klon auf Thomas' Computer einmal
  `git config user.email 6277652+manganite@users.noreply.github.com` (lokal gesetzt 4.11.2026). Nicht in
  der Cloud-Sitzung: Dort committet Claude mit eigener, signierter Adresse; eine andere macht die Commits
  auf GitHub „Unverified“.
- Commits enden mit `Co-Authored-By: …`, in Sitzungen mit Link (claude.ai) zusätzlich mit
  `Claude-Session: …`; PR-Texte mit „🤖 Generated with Claude Code“ und, falls vorhanden, dem
  Sitzungslink (in der Cloud-Sitzung: `docs/cloud.md`, Fusszeile).
- **Issues im PR-Text mit „Closes #N“** (bzw. „Fixes #N“), auch in einem sonst deutschen Text: GitHub schliesst ein
  Issue beim Merge nur mit einem englischen Schlüsselwort; „Schliesst #123“ liess stereography#123 offen (9.11.2026).
  Schliesst ein PR ein Issue nur zum Teil, „Zu #N“ schreiben, dann bleibt es offen.
