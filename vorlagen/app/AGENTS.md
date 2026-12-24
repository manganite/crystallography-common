# Muster-App

<Ein Satz: was die App ist.> Live: https://manganite.github.io/muster-app/ (**in Entwicklung**: Link-Adressen
und Speicher noch nicht stabil, Leitfaden Abschn. 8). Alles Weitere in [README.md](README.md).

**Zuerst lesen:** `../crystallography-common/AGENTS.md` (Arbeitsweise, Regeln und Review aller Apps). Fehlt der
Ordner: `https://github.com/manganite/crystallography-common` daneben klonen.

## Befehle

- Tests: `node --test tests/*.test.mjs`
- Typen und Lint: `npx tsc -p .`, `npx eslint .`

## Regeln, die immer gelten

- Gespräch und Repository auf Deutsch (Schweizer Schreibung).
- Nie auf `main` committen; Mergen, Releases und Tags nur auf Thomas' OK. Die Live-Seite ändert sich nur durch
  einen Release-Tag.
- `lib/common/`, `tools/common/` und `lib/kern/` nie von Hand ändern.
- Das Repository ist öffentlich: nichts Privates; auf Thomas' Computer mit der Noreply-Adresse committen.
- <Nur bleibende Regeln und Fallstricke, die der Code nicht zeigt.>

## Bei Bedarf lesen

| Vor | Lesen |
|---|---|
| jeder Änderung an der App | [`GUIDE.md`](GUIDE.md) und `../crystallography-common/LEITFADEN.md` |

## Review

Stufen wie in `../crystallography-common/AGENTS.md`. Gründlich ist hier: <Pfade bzw. Arten der Änderung>.
