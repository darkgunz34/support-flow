# SupportFlow

API de gestion de tickets SAV. Support de formation — le code est le décor, pas le sujet.

## Stack
- FastAPI + SQLModel (SQLite), Python 3.11+.
- Tests : pytest.

## Commandes
- Lancer l'API : `uvicorn app.main:app --reload`
- Tests : `pytest`
- Base SQLite auto-créée et amorcée au démarrage (`supportflow.db`).

## Structure
- `app/main.py` — routes FastAPI.
- `app/models.py` — `Customer`, `Agent`, `Ticket` (SQLModel).
- `app/services/tickets.py` — logique tickets et transitions de statut.
- `app/services/sla.py` — calcul des objectifs SLA.
- `docs/` — conventions API, runbook incidents, glossaire métier (la vérité métier).
- `mcp/jira_sim.py` — serveur MCP « Jira » simulé.

## Règles
- Les endpoints suivent `docs/conventions-api.md` (enveloppe, pagination, erreurs).
- Les corrections de bugs se font **doc en main** : la règle métier prime sur l'intuition.
