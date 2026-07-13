---
name: api-conventions
description: Conventions REST de l'équipe SupportFlow. À utiliser pour tout ajout ou modification d'endpoint (contrôleur NestJS dans src/).
---

Lors de la création ou modification d'un endpoint SupportFlow :

1. Réponses enveloppées : `{ data, meta }` via le helper `envelope()`
   (`src/common/envelope.ts`). Type de retour `Envelope<...>` explicite.
2. Pagination sur les collections : `?page=` / `?size=`, `meta` contient
   `page`, `size`, `total`.
3. Erreurs : `{ error: { code, message } }` (lever une `TicketError`, jamais
   de stacktrace exposée).
4. Commentaire de résumé au-dessus du handler ; `@HttpCode(...)` explicite si
   le code diffère de 200 (ex. `201` à la création).
5. Logique métier dans un service injecté (`*.service.ts`), jamais dans le
   contrôleur. Un test dans `test/` pour chaque nouvelle route.

Pour le détail complet : `docs/conventions-api.md`.
