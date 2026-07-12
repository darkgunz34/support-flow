# SupportFlow

Projet fil rouge de la formation **Journée 4 — Skills, sous-agents & MCP**.

Une petite API de gestion de tickets SAV (FastAPI + SQLite). Le code n'est pas le
sujet : c'est le terrain sur lequel on industrialise Claude Code (skills, agents, MCP).

## Installation

```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt
```

## Lancer

```bash
uvicorn app.main:app --reload      # API sur http://127.0.0.1:8000 (/docs pour Swagger)
pytest                             # la suite de tests (verte)
```

## Ce qu'il y a dedans

- `app/` — l'API et sa logique métier.
- `docs/` — conventions, runbook, glossaire : **la vérité métier**.
- `tests/` — couverture partielle (volontairement).
- `mcp/jira_sim.py` — backlog Jira simulé (SUP-1 à SUP-50).
- `.claude/` — vide au départ. C'est vous qui le remplissez : c'est le livrable du jour.

> Deux bugs bien réels dorment dans le code (`SUP-42`, `SUP-17`). Ils ne se
> corrigent qu'avec la doc en main — c'est tout l'enjeu de la journée.
