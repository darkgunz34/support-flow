---
name: pr-summary
description: Résume les changements en cours pour la revue d'équipe.
context: fork
agent: Explore
allowed-tools: Bash(git diff:*), Bash(git log:*), Bash(git ls-files:*)
---

## Contexte (capturé à l'invocation)

Diff en cours :

!`git diff HEAD`

Fichiers touchés :

!`git diff --name-only HEAD`

Fichiers nouveaux, non encore suivis (absents du diff ci-dessus) :

!`git ls-files --others --exclude-standard`

Derniers commits :

!`git log --oneline -5`

## Tâche

Résume ces changements pour la revue d'équipe, en français,
en **5 bullet points maximum** :

- **Quoi** : ce qui change, fonctionnellement.
- **Pourquoi** : l'intention probable, déduite du diff et des commits.
- **Risques** : ce qui pourrait casser (régressions, cas limites).
- **Vigilance revue** : où le relecteur doit passer du temps.

Pas de paraphrase ligne à ligne du diff — une synthèse qu'un relecteur
lit en 30 secondes.
