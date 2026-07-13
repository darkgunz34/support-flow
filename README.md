# SupportFlow

Projet fil rouge de la formation **Journée 4 — Skills, sous-agents & MCP**.

Une petite API de gestion de tickets SAV (NestJS + SQLite). Le code n'est pas le
sujet : c'est le terrain sur lequel on industrialise Claude Code (skills, agents, MCP).

## Prérequis (formateur — corrigé TP1)

Socle technique :
- **Node.js ≥ 20 LTS** + **npm** (`node --version`).
- **Claude Code** installé, en mode permission **`default`** — surtout PAS
  `bypassPermissions` : sinon les démos de permissions ne démontrent rien.
- **git**.
- Après clonage : `npm install`, puis `npm test` doit être **vert** (9 tests).

Spécifique à cette branche :
- Les skills sont **déjà en place** dans `.claude/skills/` (référence) — ne pas
  les reconstruire. Le déroulé pas-à-pas des démos et du corrigé TP1 est dans
  `GUIDE-FORMATEUR.md`.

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
- `.claude/skills/` + `.claude/agents/` — le corrigé TP1 (skills + agent `security-auditor`), référence formateur.
- `GUIDE-FORMATEUR.md` — le déroulé pédagogique (à ne pas distribuer aux stagiaires).

> Deux bugs bien réels dorment dans le code (`SUP-42`, `SUP-17`). Ils ne se
> corrigent qu'avec la doc en main — c'est tout l'enjeu de la journée.
