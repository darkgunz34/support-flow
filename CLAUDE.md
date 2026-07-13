# SupportFlow

API de gestion de tickets SAV. Support de formation — le code est le décor, pas le sujet.

## Stack
- NestJS 11 + TypeORM (SQLite via better-sqlite3), TypeScript, Node ≥ 20.
- Tests : Jest.

## Commandes
- Lancer l'API : `npm run start:dev` (port 3000, `http://127.0.0.1:3000`)
- Tests : `npm test`
- Base SQLite auto-créée (`synchronize`) et amorcée au démarrage (`supportflow.db`).

## Structure
- `src/main.ts` — bootstrap (filtre d'erreurs, amorçage).
- `src/app.module.ts` — module racine, config TypeORM.
- `src/entities/` — `Customer`, `Agent`, `Ticket` (entités TypeORM).
- `src/common/` — `envelope()` (enveloppe `{data, meta}`), `TicketError` + filtre.
- `src/tickets/` — contrôleur, `tickets.service.ts` (logique + transitions), `sla.service.ts`.
- `src/health/` — sonde `/health`.
- `test/` — specs Jest (`*.spec.ts`).
- `docs/` — conventions API, runbook incidents, glossaire métier (la vérité métier).
- `mcp/jira-sim.ts` — serveur MCP « Jira » simulé (TypeScript).

## Règles
- Les endpoints suivent `docs/conventions-api.md` (enveloppe, pagination, erreurs).
- La logique métier vit dans un service injecté, jamais dans le contrôleur.
- Les corrections de bugs se font **doc en main** : la règle métier prime sur l'intuition.
