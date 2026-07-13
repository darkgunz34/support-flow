---
name: check-conventions
description: Vérifie la conformité des endpoints aux conventions API SupportFlow (enveloppe, type de retour). À utiliser pour auditer ou relire un contrôleur NestJS.
allowed-tools: Bash(node:*), Read
---

1. Exécute le détecteur déterministe :
   ```
   node ${CLAUDE_SKILL_DIR}/scripts/check.mjs src
   ```
   (ou un chemin de contrôleur précis, ex. `src/tickets/tickets.controller.ts`).
2. Pour **chaque violation** signalée, lis le code concerné et propose le
   correctif minimal — le script détecte, c'est toi qui juges et corriges.
3. Termine par une table récapitulative : `contrôleur:ligne | règle | correctif`.

Si le script ne signale aucune violation, dis-le clairement (ne fabrique pas
de faux problèmes).

Détail des règles vérifiées et de leurs limites : [reference.md](reference.md).
