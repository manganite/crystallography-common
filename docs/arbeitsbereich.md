# Arbeitsbereich

Lesen beim Einrichten einer Umgebung (Ordner, VS Code, WSL, Zotero, lokaler Server).

Die Repositories liegen nebeneinander in einem Arbeitsordner, damit eine Sitzung alle sieht. Der
Arbeitsordner ist selbst kein Repository (keine verschachtelten Repos, keine Submodule); Ordnername =
Repo-Name, bei den Apps auch Pfad auf GitHub Pages:

```
<arbeitsordner>/crystallography-common
<arbeitsordner>/stereography
<arbeitsordner>/plane-groups
<arbeitsordner>/symcrys        eigenes Projekt (#99)
<arbeitsordner>/birss-app      eigenes Projekt, baut künftig auf symcrys auf
```

- **symcrys und birss-app** liegen im selben Arbeitsordner, sind aber eigene Projekte mit eigenen Regeln
  (englisch; für sie gelten weder die Regeln der Familie noch der Leitfaden, sondern ihre eigene `AGENTS.md`;
  vor Arbeit dort diese lesen). Daneben liegen sie, weil eine
  Sitzung für die Apps symcrys lesen muss (die Apps übernehmen es aus dem Release-Paket, `docs/gemeinsamer-code.md`,
  „Rechenkern symcrys übernehmen“) und birss-app so mit einer lokalen Fassung von symcrys getestet werden kann (Ablauf in den Repos selbst). Sie gehören nicht in den
  Workspace der Familie: in einem eigenen VS-Code-Fenster öffnen (`code .` im Ordner), sonst lädt die
  Erweiterung die Regeln der Familie.
- **VS Code:** `crystallography-common/kristallographie.code-workspace` öffnen (alle Repos in einem
  Fenster, Kopien des gemeinsamen Codes schreibgeschützt). Liegt in common, damit sie versioniert und
  überall gleich ist; eine neue App ergänzt dort ihren Ordner.
- **Welche Regeln Claude Code lädt:** die `CLAUDE.md` des Startordners und der Ordner darüber, samt
  `@`-Verweisen; die der Nachbarordner nicht. Die VS-Code-Erweiterung startet im Arbeitsbereich im ersten
  Ordner (common) und lädt nur dessen Regeln. **Vor Arbeit an einer App deshalb deren `AGENTS.md` und `GUIDE.md`
  lesen** (`../<app>/`). Startet Claude Code in einer App (App-Ordner allein öffnen oder `claude` dort), lädt
  deren `CLAUDE.md` die `AGENTS.md` der App und von common; `GUIDE.md` und `LEITFADEN.md` liest man nach den
  Verweisen dort.
- **Lokal wie GitHub Pages:** `node crystallography-common/tools/server.mjs` bedient den Arbeitsordner
  unter http://127.0.0.1:8000/ (`/stereography/`, `/plane-groups/`; Links zwischen den Apps
  funktionieren).
- Den Arbeitsordner nicht in einen synchronisierten Ordner legen (iCloud, OneDrive, Dropbox): verträgt
  sich nicht mit Git.
- **Unter Windows mit WSL** (auf Thomas' Rechner eingerichtet 21.11.2026): Der Arbeitsordner liegt im
  Linux-Dateisystem von WSL (z. B. `~/dev/crystallography`), nicht unter `/mnt/c`. VS Code mit der
  Erweiterung „WSL“; Fenster aus dem WSL-Terminal öffnen, für die Familie mit
  `code crystallography-common/kristallographie.code-workspace`, für symcrys oder birss-app mit `code .`
  im Ordner (VS Code Insiders: `code-insiders`, bei Thomas als Alias `code`). Dann laufen Git, Node und
  Claude Code in Linux; Erweiterungen, auch Claude Code, im WSL-Fenster installieren. Die Klone unter WSL
  brauchen die Noreply-Adresse (`docs/git-releases.md`).
- **Zotero für Claude Code unter WSL:** Claude Code unter WSL hat eine eigene Konfiguration und sieht die
  MCP-Server der Desktop-App nicht. Das Zotero-MCP (`zotero-mcp.exe`, das die Desktop-App über
  `claude_desktop_config.json` startet) ist ein Windows-Programm. Claude Code unter WSL startet dasselbe
  Programm, mit Pfad und Werten aus `claude_desktop_config.json` (Pfad mit `/mnt/c/…` geschrieben):

  ```
  claude mcp add --scope user zotero -e ZOTERO_LOCAL=true -e ZOTERO_EMBEDDING_MODEL=default \
    -e WSLENV=ZOTERO_LOCAL:ZOTERO_EMBEDDING_MODEL -- /mnt/c/Users/<name>/.local/bin/zotero-mcp.exe
  ```

  So läuft es unter Windows, wo die lokale Schnittstelle von Zotero (`localhost`) erreichbar ist; ein
  Linux-Prozess unter WSL 2 sieht sie nicht ohne Weiteres. `WSLENV` gibt die beiden Variablen an das
  Windows-Programm weiter (es ersetzt ein schon gesetztes `WSLENV`; weitere Variablen in dieselbe Liste).
  Von Hand eingetragen statt mit `claude mcp add-from-claude-desktop`, damit Pfad und `WSLENV` stimmen.
  `claude mcp list` zeigte den Server am 21.11.2026 als verbunden.
- In einer Cloud-Sitzung fehlende Repositories klonen (`https://github.com/manganite/<name>`), symcrys immer
  (wie in den Anweisungen des claude.ai-Projekts), birss-app, wenn die Aufgabe sie betrifft.
- Eine Einstiegsseite für die Familie ist geplant (Issue #12); sie käme als weiteres Repo daneben.
