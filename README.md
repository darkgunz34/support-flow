# SupportFlow

Projet fil rouge de la formation **Journée 4 — Skills, sous-agents, MCP & Sécurité**.

Une petite API de gestion de tickets SAV (NestJS + SQLite). Le code n'est pas le
sujet : c'est le terrain sur lequel on industrialise Claude Code.

## Prérequis
- **Node.js ≥ 20 LTS** + **npm** (`node --version`)
- **Claude Code** installé, en mode permission **`default`** (pas `bypassPermissions`)
- **git**
- Après clonage : `npm install`, puis `npm test` (vert)

## Consigne — le workflow ancré (MCP)
Traitez un ticket de bout en bout en croisant Jira (MCP) + doc + code + tests.
1. Brancher le serveur MCP : `claude mcp add jira-sim -- npx tsx mcp/jira-sim.ts` (vérifier `/mcp`)
2. Traiter **SUP-17** doc en main (glossaire) : corriger `src/tickets/sla.service.ts`,
   ajouter le test P3/P4, commenter le ticket en **citant le glossaire**
3. Étendre le serveur : ajouter `jira_transition_issue` avec une **garde**
   (interdire la re-clôture — la règle SUP-42, rejouée côté serveur)

Preuve : clôturer SUP-17 depuis la conversation ; re-clôturer → refus propre et expliqué.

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
- `.claude/skills/` + `.claude/agents/` — acquis des blocs précédents

> Deux bugs volontaires dorment dans le code (`SUP-42`, `SUP-17`). Ils ne se
> corrigent qu'avec la doc en main.
