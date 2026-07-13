# SupportFlow

Projet fil rouge de la formation **Journée 4 — Skills, sous-agents & MCP**.

Une petite API de gestion de tickets SAV (NestJS + SQLite). Le code n'est pas le
sujet : c'est le terrain sur lequel on industrialise Claude Code (skills, agents, MCP).

## Prérequis (avant TP2)

Socle technique :
- **Node.js ≥ 20 LTS** + **npm** (`node --version`).
- **Claude Code** installé, en mode permission **`default`**.
- **git**.
- Après clonage : `npm install`, puis `npm test` doit être **vert** (9 tests).

Pédagogique :
- Avoir suivi **TP1**. Cette branche fournit déjà le **corrigé de TP1** dans
  `.claude/` — tout le monde repart au même point, quel que soit son avancement.

Spécifique MCP (cœur du TP2) :
- Le serveur MCP « Jira simulé » se lance via `npm run mcp:jira` (utilise `tsx`,
  installé par `npm install`).
- Il faut le **déclarer dans la config MCP de Claude Code** pour ce projet —
  la marche à suivre est donnée pendant le bloc MCP.

## Consigne — TP2 (le workflow ancré : MCP)

En binôme, sur votre copie. Objectif : traiter un ticket **de bout en bout** en
croisant Jira (MCP) + doc interne + code + tests.

### Exercice 1 — brancher jira-sim et explorer (~10 min)
Déclarer le serveur MCP, puis explorer le backlog.
```bash
claude mcp add jira-sim -- npx tsx mcp/jira-sim.ts
```
Vérifier `/mcp` (connected), puis : « Liste les tickets ouverts de priorité P1 ».

### Exercice 2 — traiter SUP-17 de bout en bout (~25 min)
1. `jira_get_issue(SUP-17)` → le symptôme décrit par le support.
2. Lire la doc pertinente (`docs/glossaire-metier.md`, barème SLA) **avant** de coder.
3. Corriger le bug dans `src/tickets/sla.service.ts`.
4. Faire tourner `npm test` (ajouter le test qui manquait sur P3/P4).
5. Commenter le ticket : résumé du fix + **source citée**.
- **Contrainte** : le commentaire doit **citer le glossaire** — une réponse
  ancrée se prouve.
- Plus subtil que SUP-42 : le bug est **partiel** (certaines priorités seulement),
  lisez vraiment le glossaire.

### Exercice 3 — étendre le serveur (~20 min)
Ajouter à `mcp/jira-sim.ts` un tool `jira_transition_issue(key, status)` avec une
**garde métier** : interdire la re-clôture d'un ticket déjà fermé.
- C'est la règle de **SUP-42**, réimplémentée **côté serveur** : la défense en
  profondeur (elle vit déjà côté API).
- Après modification du serveur, **reconnecter** (relancer la session, ou
  `claude mcp remove`/`add`).
- **Recette** : clore SUP-17 depuis la conversation ; re-clore SUP-17 → **refus
  propre et expliqué**.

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
- `.claude/skills/` + `.claude/agents/` — le corrigé de TP1 (skills + agent `security-auditor`), déjà en place : point de départ commun du TP2.

> Deux bugs bien réels dorment dans le code (`SUP-42`, `SUP-17`). Ils ne se
> corrigent qu'avec la doc en main — c'est tout l'enjeu de la journée.
