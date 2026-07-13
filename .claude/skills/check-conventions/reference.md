# check-conventions — détail des règles

Ce document est chargé **à la demande** (niveau 3 de la progressive disclosure) :
le `SKILL.md` n'en a besoin que si le modèle veut le détail.

## Ce que le script `scripts/check.mjs` vérifie (déterministe)

**Règle « enveloppe / type de retour »** — tout handler de route
(`@Get`, `@Post`, `@Put`, `@Patch`, `@Delete`) d'un `*.controller.ts` doit
déclarer un type de retour `Envelope<...>` (ou `Promise<Envelope<...>>`).

C'est la trace statique et fiable de la convention §1 (réponse enveloppée
`{data, meta}`) et §4 (type de sortie explicite). Un handler qui renvoie une
entité brute (`Promise<Ticket>`) est signalé.

Le script est **volontairement simple** (regex, zéro dépendance, lancé avec
`node`) : c'est un détecteur, pas un compilateur TypeScript. Il peut manquer des
cas tordus (signatures très inhabituelles). Ce qu'il signale est fiable ; ce
qu'il ne signale pas doit quand même être relu au regard des règles ci-dessous.

## Ce que le MODÈLE doit vérifier en plus (jugement contextuel)

Le script ne couvre pas tout. Pour chaque route, vérifier aussi contre
`docs/conventions-api.md` :

- **§2 Pagination** — collection ⇒ `?page=`/`?size=` et `meta` avec
  `page`, `size`, `total`.
- **§3 Erreurs** — `{ error: { code, message } }` via `TicketError`, jamais de
  stacktrace exposée.
- **§4 Documentation** — commentaire de résumé au-dessus du handler,
  `@HttpCode(...)` explicite si code ≠ 200.
- **§5 Tests** — au moins un test (`test/*.spec.ts`) couvrant nominal + erreur.
- **Séparation** — logique métier dans un service injecté, pas dans le contrôleur.

## Division du travail

- **Script** = détection déterministe, testable, rapide, gratuite en tokens
  (seule sa sortie entre en contexte).
- **Modèle** = lecture du code signalé, jugement contextuel, correctif minimal.

Un exemple d'endpoint conforme : [examples/endpoint.controller.ts](examples/endpoint.controller.ts).
