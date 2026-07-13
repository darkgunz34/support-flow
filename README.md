# SupportFlow

Projet fil rouge de la formation **Journée 4 — Skills, sous-agents, MCP & Sécurité**.

Une petite API de gestion de tickets SAV (NestJS + SQLite). Le code n'est pas le
sujet : c'est le terrain sur lequel on industrialise Claude Code.

## Prérequis
- **Node.js ≥ 20 LTS** + **npm** (`node --version`)
- **Claude Code** installé, en mode permission **`default`** (pas `bypassPermissions`)
- **git**
- Après clonage : `npm install`, puis `npm test` (vert)

## Consigne — créer votre premier sous-agent
Créez un sous-agent **read-only** utile (auditeur sécurité, relecteur d'architecture,
vérification RGPD…).
- `tools` **bornés** (pas d'`Edit` / `Write` s'il ne doit rien modifier)
- une `description` qui **délègue** (« use proactively », QUOI + QUAND)
- un **format de restitution** imposé

Preuve : il se déclenche seul sur une vraie demande, et il ne peut pas sortir de son périmètre.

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
- `.claude/skills/` — les skills du bloc précédent (déjà en place)
- `.claude/agents/` — **vide** : c'est vous qui créez l'agent (le livrable).

> Deux bugs volontaires dorment dans le code (`SUP-42`, `SUP-17`). Ils ne se
> corrigent qu'avec la doc en main.
