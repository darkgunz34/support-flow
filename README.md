# SupportFlow

Projet fil rouge de la formation **Journée 4 — Skills, sous-agents, MCP & Sécurité**.

Une petite API de gestion de tickets SAV (NestJS + SQLite). Le code n'est pas le
sujet : c'est le terrain sur lequel on industrialise Claude Code.

## Prérequis
- **Node.js ≥ 20 LTS** + **npm** (`node --version`)
- **Claude Code** installé, en mode permission **`default`** (pas `bypassPermissions`)
- **git**
- Après clonage : `npm install`, puis `npm test` (vert)

## Consigne — créer votre premier skill
Créez un skill utile à votre équipe (documentation, architecture, métier, développement).
- une `description` qui **déclenche** (QUOI + QUAND, avec le vocabulaire réel)
- un corps clair et court
- au besoin : injection `` !`cmd` `` et/ou `allowed-tools` bornés

Preuve : le skill se déclenche au bon moment (ou via `/nom`).

## Lancer
```bash
npm install
npm run start:dev      # API sur http://127.0.0.1:3000
npm test
```

## Ce qu'il y a dedans
- `src/` — l'API (NestJS) et sa logique métier
- `docs/` — conventions, runbook, glossaire : **la vérité métier**
- `test/` — couverture partielle (volontaire)
- `mcp/jira-sim.ts` — backlog Jira simulé (serveur MCP TypeScript)
- `.claude/` — **vide** : c'est vous qui le remplissez (le livrable).

> Deux bugs volontaires dorment dans le code (`SUP-42`, `SUP-17`). Ils ne se
> corrigent qu'avec la doc en main.
