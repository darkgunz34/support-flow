# SupportFlow

Projet fil rouge de la formation **Journée 4 — Skills, sous-agents & MCP**.

Une petite API de gestion de tickets SAV (NestJS + SQLite). Le code n'est pas le
sujet : c'est le terrain sur lequel on industrialise Claude Code (skills, agents, MCP).

## Prérequis (avant TP1)

- **Node.js ≥ 20 LTS** + **npm** (vérifier : `node --version`).
- **Claude Code** installé, en mode permission **`default`** (pas
  `bypassPermissions` : le TP joue sur les permissions, elles doivent s'appliquer).
- **git**.
- Après clonage : `npm install`, puis `npm test` doit être **vert** (9 tests)
  avant de commencer.

Aucune connaissance préalable requise : `.claude/` est **vide**, c'est vous qui
le construisez pendant le TP — c'est le livrable.

## Installation

```bash
npm install
```

## Lancer

```bash
npm run start:dev      # API sur http://127.0.0.1:3000
npm test               # la suite de tests (verte)
```

Endpoints : `GET /health`, `GET /tickets` (paginé, `?status=`/`?priority=`/`?page=`/`?size=`),
`GET /tickets/:id`, `POST /tickets`, `PATCH /tickets/:id/status`, `GET /tickets/:id/sla`.

## Ce qu'il y a dedans

- `src/` — l'API (NestJS) et sa logique métier (services).
- `docs/` — conventions, runbook, glossaire : **la vérité métier**.
- `test/` — couverture partielle (volontairement).
- `mcp/jira-sim.ts` — backlog Jira simulé (SUP-1 à SUP-50), serveur MCP TypeScript.
- `.claude/` — vide au départ. C'est vous qui le remplissez : c'est le livrable du jour.

> Deux bugs bien réels dorment dans le code (`SUP-42`, `SUP-17`). Ils ne se
> corrigent qu'avec la doc en main — c'est tout l'enjeu de la journée.
