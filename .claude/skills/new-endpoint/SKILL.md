---
name: new-endpoint
description: Ajoute un endpoint NestJS conforme aux conventions de l'équipe (enveloppe, pagination, erreurs, tests). Invocation manuelle uniquement.
argument-hint: <méthode> <chemin> [précisions]
disable-model-invocation: true
---

Ajoute l'endpoint **$1 $2** à l'API SupportFlow.

Demande complète : $ARGUMENTS

## Étapes obligatoires

1. Lis `docs/conventions-api.md` en entier avant d'écrire la moindre ligne.
2. Ajoute la route dans un **contrôleur** de `src/` (`*.controller.ts`) et mets
   la logique métier dans un **service** injecté (`*.service.ts`) — jamais de
   logique métier dans le contrôleur.
3. Respecte scrupuleusement les conventions :
   - réponse enveloppée `{data, meta}` via le helper `envelope()`
     (`src/common/envelope.ts`) ;
   - si la route renvoie une collection : pagination `?page=` / `?size=` et
     `meta` contenant `page`, `size`, `total` ;
   - erreurs au format `{error: {code, message}}` (lever une `TicketError` ou
     équivalent, jamais de stacktrace exposée) ;
   - commentaire de résumé au-dessus du handler, type de retour `Envelope<...>`
     explicite, `@HttpCode(...)` explicite si le code diffère de 200.
4. Écris au moins un test dans `test/` (`*.spec.ts`, Jest) : cas nominal **et**
   un cas d'erreur.
5. Lance `npm test` et ne conclus que si tout est vert.

## Interdits

- Ne modifie aucune route existante.
- Ne touche pas aux entités (`src/entities/`) sauf si la demande l'exige
  explicitement — dans ce cas, signale-le clairement dans ta réponse.
