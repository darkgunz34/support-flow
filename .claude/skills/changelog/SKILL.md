---
name: changelog
description: Génère ou actualise CHANGELOG.md à partir de l'historique git réel du dépôt.
disable-model-invocation: true
allowed-tools: Bash(git log:*), Bash(date:*)
---

## Contexte injecté à l'invocation

Historique récent du dépôt (réel, capturé à l'instant) :

!`git log --oneline -15`

Date du jour : !`date +%F`

## Tâche

Rédige ou actualise `CHANGELOG.md` à la racine du dépôt, au format
[Keep a Changelog](https://keepachangelog.com/fr/) :

- Une section `## [Non publié] - <date du jour>` en tête regroupant les
  commits ci-dessus, classés par rubrique : `### Ajouté`, `### Modifié`,
  `### Corrigé`.
- Une entrée par changement significatif, formulée pour un lecteur humain
  (pas de hash, pas de jargon git) — appuie-toi sur les messages de commit
  injectés ci-dessus, ne réinvente rien.
- En français.

Si `CHANGELOG.md` existe déjà, complète la section `[Non publié]` sans
réécrire l'historique des versions publiées.
