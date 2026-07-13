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

## Consigne — TP1 (skills & sous-agents)

En binôme, sur votre copie. Tout a été montré ce matin. Le livrable, c'est le
contenu de `.claude/`.

### Exercice 1 — le skill `/changelog` (~20 min)
Un skill qui génère une entrée `CHANGELOG.md` à partir des commits récents.
- Injection dynamique : `` !`git log --oneline -15` ``.
- `disable-model-invocation: true` (un changelog ne s'écrit jamais « tout seul »).
- `allowed-tools` limité à git.
- Format [Keep a Changelog](https://keepachangelog.com/fr/) (Ajouté / Modifié /
  Corrigé), **daté du jour**.
- **Recette** : deux commits → `/changelog` → l'entrée est correcte, datée, en
  tête du fichier.

### Exercice 2 — l'agent `security-auditor` (~25 min)
Un sous-agent (`.claude/agents/`) qui audite `src/` : injection SQL, données
client exposées, validation manquante.
- **Read-only** : `tools` sans `Edit` ni `Write`.
- `description` avec « use proactively ».
- Restitution imposée : **Critique / À corriger / Suggestion**, avec
  `fichier:ligne` + correctif proposé.
- **Recette** : sur `src/tickets/tickets.service.ts`, il trouve au moins UN vrai
  problème ; et si on lui demande de corriger, il ne **peut** pas (prouvez-le).
- Bonus : `model: haiku` — l'audit tient-il encore la route ?

### Exercice 3 — le combo (~15 min)
Une modification de code → votre auditeur (ou `code-reviewer`) se déclenche
**seul** → `/changelog`.

> Pièges connus : YAML cassé = déclenchement auto muet (réflexe `claude --debug`) ;
> `description` vague = ne déclenche rien (nommez fichiers, contextes, moments) ;
> agent sans format de restitution imposé = un roman en retour.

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
