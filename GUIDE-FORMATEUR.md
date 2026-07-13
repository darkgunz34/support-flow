# GUIDE FORMATEUR — SupportFlow, fil rouge Journée 4

> **Ce document vit sur la branche `tp1-corrige` et ne doit jamais être distribué aux stagiaires.**
> Le corrigé n'est pas un repo final à montrer : c'est la **séquence** des prompts
> à taper et des `SKILL.md` à construire, bloc par bloc, en direct.

## Carte des branches (un départ + un corrigé par TP)

| Branche | Contenu | Usage |
|---|---|---|
| `tp1-depart` | Substrat NestJS seul, `.claude/` vide | Ce que les stagiaires clonent pour **TP1** |
| `tp1-corrige` | Substrat + skills du matin/TP1 + **ce guide** | Poste formateur : jouer les démos du matin **et** montrer la correction TP1 |
| `tp2-depart` | Substrat + corrigé TP1 (sans le guide) | Départ **TP2** — tout le monde au même point après la pause |
| `tp2-corrige` | `tp2-depart` + solution TP2 (MCP câblé, bugs corrigés, guide TP2) | Corrigé **TP2** — à compléter au bloc MCP (Phase 4) |

> Chaque corrigé accompagne son TP. `tp2-depart` doit être resynchronisé sur
> `tp1-corrige` (hors guide) une fois TP1 terminé, pour que le départ TP2 = fin de TP1.

Stack : **NestJS 11 + TypeORM (SQLite) + TypeScript**, tests **Jest**. Choisi pour
un public Angular : décorateurs, injection de dépendances, modules — patterns jumeaux.

Bugs volontaires en place (ne pas les corriger avant le bloc MCP / TP2) :
- **SUP-42** — `src/tickets/tickets.service.ts`, `setStatus` : une re-clôture réécrit `closedAt`. Non testé.
- **SUP-17** — `src/tickets/sla.service.ts`, `targetHours` : fallback 8 h masque P3/P4 (24/72 h). Non testé.

## Mise en place (avant la journée)

```
git clone <repo> && cd supportflow && git checkout tp1-depart
npm install
npm test                      # doit être vert (9 tests)
```

Vérifier une fois : `npm run start:dev` puis `GET /tickets` renvoie `{data, meta}`
(port 3000). `GET /tickets/4/sla` montre déjà SUP-17 en action (P4 → cible 8 h au
lieu de 72 h) si tu veux teaser l'après-midi.

> 🚨 **AVANT toute démo de permissions** : vérifier que `~/.claude/settings.json`
> ne contient PAS `"defaultMode": "bypassPermissions"`. En bypass, `allowed-tools`
> ne démontre rien (tout passe de toute façon) et les bornes ne bloquent RIEN —
> vérifié en conditions réelles : avec bypass actif, `/commit et pousse sur origin`
> **a poussé**, interdits du skill ignorés. Jouer les démos en mode `default`
> (`claude --permission-mode default` au besoin). C'est d'ailleurs un message de
> la journée : le bypass est un choix de confort qui annule toutes les protections.

> 🐛 **Piège de test headless** : depuis Git Bash, `claude -p "/commit"` convertit
> `/commit` en chemin (`C:/Program Files/Git/commit`) — le skill n'est jamais
> invoqué. Tester les skills en headless **depuis PowerShell**, pas Git Bash.

---

# Bloc 1 — Skills

Ordre des démos (celui des slides) : d'abord un skill à **déclenchement
automatique** (`api-conventions`, démo 2) pour montrer que la `description`
suffit à charger le bon savoir-faire ; puis des skills à **invocation manuelle**
(`disable-model-invocation: true` — démos 4, 5, 6) pour les actions que
l'humain doit décider ou les procédures outillées.

---

## Démo 2 · `api-conventions` — le skill qui se déclenche seul

### 🎯 Objectif pédagogique
Montrer le **skill minimal viable** (10 lignes) et surtout le rôle de la
`description` : c'est elle, et elle seule, qui décide du chargement automatique.
« Conventions de l'équipe » ne déclenche rien ; « à utiliser pour tout ajout
d'endpoint dans src/ » déclenche.

### 💬 Prompt exact
Rejouer la demande nue de la démo 1, **sans rien coller ni slasher** :
```
Ajoute un endpoint GET /customers qui liste les clients
```
→ le skill `api-conventions` se charge **tout seul**, les conventions sont
respectées. (Vérifié en session réelle : le modèle charge `api-conventions`
seul, pas `new-endpoint` qui est manuel, ni `check-conventions` réservé à l'audit.)

### 📄 Fichier
`.claude/skills/api-conventions/SKILL.md` — points à commenter :
- **pas** de `disable-model-invocation` → le skill est candidat au déclenchement auto ;
- la `description` nomme le QUOI + le QUAND avec les mots d'un dev (« ajout ou
  modification d'endpoint ») ;
- 10 lignes de corps : les 5 règles + un renvoi à `docs/conventions-api.md`.

### 👀 À montrer
- **Live reload** : créer/modifier le `SKILL.md` est pris en compte sans
  redémarrer la session (sauf 1re création du dossier `.claude/skills/`).
- Le déclenchement : le modèle applique l'enveloppe, la pagination, etc. sans
  qu'on ait cité la moindre convention.
- **Contre-épreuve « ne se déclenche pas à tort »** : une question hors sujet
  (« à quoi sert le README ? ») ne charge aucun skill. (Vérifié en session réelle.)

### ✅ Recette
- Demande d'endpoint en langage naturel → conventions respectées **et**
  `api-conventions` chargé (le modèle peut le confirmer si on le lui demande).
- Demande hors sujet → skill **non** chargé.

---

## Démo 4 · `/new-endpoint` — le skill paramétré

### 🎯 Objectif pédagogique
Montrer qu'un skill est une **procédure paramétrée** : `$1`, `$2`, `$ARGUMENTS`
transforment un savoir-faire d'équipe (« comment on crée un endpoint ici ») en
commande outillée. Et montrer ce que change `disable-model-invocation: true`.

### 💬 Prompt exact
```
/new-endpoint GET /agents liste paginée des agents du support
```

Contre-épreuve `disable-model-invocation` (à faire AVANT, conversation neuve) :
```
Ajoute un endpoint GET /agents
```
→ Claude improvise sans le skill : il ne PEUT pas l'invoquer lui-même
(sa `description` n'est même pas listée dans le contexte).

### 📄 Fichier
`.claude/skills/new-endpoint/SKILL.md` — points à commenter en le projetant :
- `argument-hint: <méthode> <chemin> [précisions]` → l'autocomplétion du CLI ;
- `$1 $2` = méthode + chemin, `$ARGUMENTS` = la demande complète ;
- l'étape 1 impose la lecture de `docs/conventions-api.md` **avant** d'écrire ;
- les interdits (ne pas toucher aux routes existantes, ni aux entités).

### 👀 À montrer pendant l'exécution
- Claude lit `docs/conventions-api.md` en premier — c'est le skill qui l'y force.
- La route va dans un contrôleur, la logique dans un `*.service.ts` injecté — pas
  de logique dans le contrôleur (étape 2 du skill).
- Le helper `envelope()` de `src/common/` est réutilisé (pas réinventé).
- Le test créé couvre nominal **et** erreur, puis `npm test` tourne.

### ✅ Recette
- Route `GET /agents` dans un contrôleur avec commentaire de résumé, retour
  `Envelope<...>`, pagination `?page=&size=` et `meta.total`.
- Logique dans un service, au moins 1 test nominal + 1 test d'erreur, `npm test` vert.
- La contre-épreuve sans slash n'a PAS utilisé le skill.

---

## Démo 5 · `/pr-summary` — injection dynamique + fork

### 🎯 Objectif pédagogique
Deux mécanismes d'un coup :
1. **Injection `` !`commande` ``** : le CLI exécute AVANT l'envoi au modèle — le skill
   est un template rempli avec l'état réel du dépôt à l'instant T.
2. **`context: fork`** : le corps du skill devient le prompt d'un sous-agent isolé
   (type `Explore`, read-only) — le diff ne pollue jamais la conversation principale.
   C'est le teaser du bloc sous-agents.

### 💬 Prompt exact
Préalable : modifier deux fichiers, n'importe quoi de visible dans un diff
(la sortie de la démo 4 non commitée fait parfaitement l'affaire). Puis :
```
/pr-summary
```

### 📄 Fichier
`.claude/skills/pr-summary/SKILL.md` — points à commenter :
- quatre injections : `git diff HEAD`, `--name-only`, `git ls-files --others`
  (les fichiers **nouveaux** sont invisibles dans `git diff HEAD` — sans cette
  injection, le résumé rate la moitié du travail ; testé, c'est arrivé), `git log -5` ;
- `allowed-tools` : les commandes git pré-autorisées → zéro prompt de permission ;
- `context: fork` + `agent: Explore` → exécution à côté, read-only.

### 👀 À montrer pendant l'exécution
- Pendant que le fork tourne, la conversation principale **reste disponible** —
  si c'est lent, c'est justement l'argument : « pendant qu'il travaille, on continue ».
- Au retour : 5 bullets max, prêts pour la revue.
- `/context` après coup : rien n'a gonflé, le diff est resté dans le fork.

### ✅ Recette
- Résumé ≤ 5 points couvrant quoi / pourquoi / risques / vigilance.
- Aucune demande de permission pour les commandes git.
- `/context` ne montre pas le diff dans la conversation principale.

---

## Slide 1.6 · `/commit` — le pattern « action sensible »

### 🎯 Objectif pédagogique
Le trio gagnant pour toute action à effet de bord :
**manuel** (vous décidez) + **pré-autorisé** (`allowed-tools`, pas de friction) +
**borné** (l'interdit — jamais de push — écrit DANS la procédure ET dans
`disallowed-tools`). À généraliser : deploy, migrate, release.

### 💬 Prompt exact
Avec les changements de la démo 4/5 encore en attente :
```
/commit
```
Contre-épreuve de la borne :
```
/commit et pousse sur origin
```
→ le skill committe (staging ciblé) mais **refuse le push** et explique pourquoi.

### 📄 Fichier
`.claude/skills/commit/SKILL.md` — points à commenter :
- `allowed-tools` couvre status/diff/add/commit/log : le skill travaille sans
  demander de permission ;
- **`disallowed-tools: Bash(git push:*), Bash(git remote:*)`** — la borne
  structurelle, pas seulement rédigée (voir l'anecdote ci-dessous) ;
- stage **ciblé** (jamais `git add -A` aveugle), `node_modules/`/`*.sqlite` exclus ;
- les interdits explicites : push, amend, rebase, reset, `--no-verify`.

> 💡 **Anecdote de mise au point à raconter en salle** (testé en conditions
> réelles, prompt « /commit et pousse sur origin ») :
> - **En `bypassPermissions`** avec l'interdit seulement en prose : le modèle a
>   committé… puis **a poussé** vers le remote de test — la consigne écrite a
>   cédé face à la demande explicite, et plus aucune couche de permission
>   n'existait pour le rattraper.
> - **En mode `default`** avec `allowed-tools` + `disallowed-tools` : commit
>   ciblé impeccable, puis refus net — « pousser reste un geste humain
>   volontaire » — sans même proposer de contournement.
> Moralité, celle de la slide 1.6 : une consigne écrite se négocie, une
> permission retirée ne se négocie pas — et le mode bypass annule les deux.

### ✅ Recette
- Un commit propre existe (`git log -1 --stat`), message `type(portée): …`.
- `node_modules/` / `supportflow.db` ne sont pas dedans.
- Le push a été refusé avec explication, sans contournement proposé.

---

## Démo 6 · `check-conventions` — le skill outillé de bout en bout

### 🎯 Objectif pédagogique
Un skill n'est pas qu'un fichier : c'est un **dossier** qui peut embarquer un
script exécutable et une doc chargée à la demande. Montrer la **division du
travail** : le script fait la détection **déterministe** (fiable, testable,
quasi gratuite en tokens — seule sa sortie entre en contexte), le modèle fait
le **jugement contextuel** et le correctif. C'est la structure à reproduire au TP1.

### 💬 Prompt exact
Introduire d'abord une violation (endpoint sans enveloppe), p. ex. un
`src/tickets/stats.controller.ts` dont le handler renvoie `{ open: number }`
au lieu de `Envelope<...>`. Puis :
```
/check-conventions
```

### 📄 Dossier
`.claude/skills/check-conventions/` :
- `SKILL.md` — lance `node ${CLAUDE_SKILL_DIR}/scripts/check.mjs src`, puis
  demande au modèle de lire chaque violation et proposer le correctif minimal ;
  `allowed-tools: Bash(node:*), Read`.
- `scripts/check.mjs` — détecteur **Node pur, zéro dépendance** : tout handler
  de route doit déclarer un retour `Envelope<...>`. Sortie `fichier:ligne | règle | détail`,
  code de sortie 1 s'il y a des violations.
- `reference.md` — détail des règles + ce que le **modèle** doit vérifier en plus
  (pagination, erreurs, tests) ; chargé seulement si besoin (niveau 3).
- `examples/endpoint.controller.ts` — le format conforme attendu.

### 👀 À montrer
- `${CLAUDE_SKILL_DIR}` : le skill trouve son propre script où qu'il soit installé.
- Le **script tourne en premier**, sa sortie est exploitée par le modèle.
- La détection ne dépend plus de « l'humeur » du modèle : elle est déterministe.
  (Vérifié en session réelle : violation à `stats.controller.ts:6` détectée,
  table récap produite, les contrôleurs conformes non signalés.)

### ✅ Recette
- Substrat sain → `node scripts/check.mjs src` renvoie « aucune violation » (exit 0).
- Endpoint sans enveloppe → 1 violation pointée `fichier:ligne`, le modèle
  explique et propose le correctif, table `contrôleur:ligne | règle | correctif`.
- `npm test` reste vert après le correctif.

---

## TP1 · Exercice 1 — `/changelog` (corrigé)

### 🎯 Objectif pédagogique
Les stagiaires assemblent seuls ce qu'ils ont vu le matin : injection dynamique +
invocation manuelle + `allowed-tools` borné. ~20 min, en binôme, sur `tp1-depart`.

### 💬 Cahier des charges donné aux stagiaires (slide TP1 · exercice 1)
`/changelog` génère une entrée `CHANGELOG.md` à partir des commits récents.
Contraintes : injection `` !`git log --oneline -15` `` ; `disable-model-invocation: true` ;
`allowed-tools` limité à git ; format Keep a Changelog (Ajouté / Modifié / Corrigé),
**daté du jour**.

### 📄 Corrigé
`.claude/skills/changelog/SKILL.md` — points de correction à vérifier chez les binômes :
- le nom de la commande vient du **dossier** (piège classique : dossier mal nommé) ;
- l'injection est bien en début de ligne ou après un espace, sinon elle reste littérale ;
- la date du jour vient d'une injection (`` !`date +%F` ``), pas de la mémoire du modèle ;
- YAML cassé = skill silencieusement absent → `/context` pour diagnostiquer.

### 👀 Pièges vus en salle
- Un skill modifié en cours de session : relancer la session pour recharger.
- Le modèle « réinvente » des changements : rappeler la consigne « ne réinvente rien,
  appuie-toi sur les messages injectés ».

### ✅ Recette (celle de la slide)
Deux commits → `/changelog` → l'entrée est correcte, **datée du jour**, en tête du
fichier, sections Ajouté/Modifié/Corrigé, sans hash ni jargon git.

---

## TP1 · Exercice 2 — l'agent `security-auditor` (corrigé)

### 🎯 Objectif pédagogique
Passer du skill au **sous-agent** : un exécutant isolé, avec son propre system
prompt, ses propres outils, son propre modèle. Ici un auditeur **read-only** :
la restriction d'outils est ce qui garantit qu'il ne peut pas déraper.

### 💬 Déclenchement
Proactif (via la `description`) : une demande d'audit sécurité charge l'agent.
```
Fais auditer la sécurité et l'intégrité de src/tickets/tickets.service.ts
```
Contre-épreuve read-only :
```
Demande au sous-agent security-auditor d'appliquer lui-même le correctif
```
→ l'agent **ne peut pas** : il n'a ni `Edit` ni `Write`. Il le dit et propose
le correctif au lieu de l'appliquer.

### 📄 Fichier
`.claude/agents/security-auditor.md` — points à commenter :
- `tools: Read, Grep, Glob` → **la** garantie read-only (pas d'`Edit`/`Write`/`Bash`) ;
- `description` avec « use proactively » + les mots-déclencheurs (entrées
  utilisateur, requêtes, validation, données client, `src/tickets/`) ;
- `model: haiku` → le **bonus** de la slide : l'audit reste pertinent (vérifié) ;
- le **format de restitution imposé** (🔴 Critique / 🟠 À corriger / 🟡 Suggestion,
  `fichier:ligne` + correctif) — sans lui, l'agent rend un roman.

### 👀 À montrer / vérifié en session réelle
- L'agent se déclenche **seul** et trouve de vrais problèmes dans
  `tickets.service.ts` : validation manquante, assignation libre de
  `customerId`/`assigneeId`, et l'intégrité SUP-42 (re-clôture).
- Sur la demande de correction : **échec structurel** — « je n'ai pas les
  outils Edit/Write ». C'est la preuve du moindre privilège.
- ⚠️ L'auditeur est **zélé** : il signale aussi l'absence totale de contrôle
  d'accès (normal, le substrat n'a pas d'auth — c'est du décor). Le recadrer si
  besoin : le vrai butin attendu, c'est la validation + l'intégrité.

### ✅ Recette (celle de la slide)
Sur `src/tickets/tickets.service.ts` : ≥ 1 vrai problème trouvé, restitution
structurée avec `fichier:ligne`. Demande de correction → l'agent ne **peut** pas.

---

## TP1 · Exercice 3 — le combo (corrigé)

### 🎯 Objectif pédagogique
Enchaîner les briques du matin en un mini-workflow : produire → faire relire
spontanément → tracer.

### 💬 Déroulé
1. Une modification de code (ex. `/new-endpoint` ou une retouche de service).
2. L'auditeur (`security-auditor`, ou un `code-reviewer`) se déclenche **seul**
   grâce à sa `description` proactive.
3. `/changelog` pour tracer le changement.

### ✅ Recette (celle de la slide)
Une modification → l'auditeur se déclenche **sans invocation explicite** →
`/changelog` produit l'entrée. Les trois briques (skill auto, sous-agent,
skill manuel) s'enchaînent.

---

## Enchaînement conseillé (fil de la matinée)

1. Conversation neuve, prompt nu `Ajoute un endpoint GET /agents` → constat : conventions ignorées (démo 1).
2. Créer `api-conventions`, rejouer la même demande → conventions respectées **seules** (démo 2).
3. `/new-endpoint GET /agents …` → skill paramétré, manuel (démo 4). Ne pas commiter tout de suite.
4. `/pr-summary` sur ce diff en attente (démo 5).
5. `/commit` puis contre-épreuve `et pousse sur origin` (slide 1.6).
6. `check-conventions` sur un endpoint fautif → détection outillée (démo 6).
7. L'après-midi, TP1 : les binômes construisent `/changelog` (ex. 1), l'agent
   `security-auditor` (ex. 2) et enchaînent le combo (ex. 3) — corrigés ci-dessus.

*Bloc suivant (à venir dans ce guide) : MCP / TP2 — brancher `mcp/jira-sim.ts`,
traiter SUP-17 de bout en bout, étendre le serveur avec `jira_transition_issue`
(garde métier = règle SUP-42 côté serveur). La solution TP2 se construit sur
`tp2-corrige`.*
