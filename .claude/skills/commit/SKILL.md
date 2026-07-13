---
name: commit
description: Crée un commit conventionnel des changements en cours. Ne pousse jamais.
disable-model-invocation: true
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git add:*), Bash(git commit:*), Bash(git log:*)
disallowed-tools: Bash(git push:*), Bash(git remote:*)
---

## État du dépôt à l'invocation

!`git status --short`

## Tâche

Crée **un** commit propre des changements en cours :

1. Examine les changements (`git diff`, `git status`) pour comprendre ce qui
   a été fait — ne te fie pas qu'aux noms de fichiers.
2. Stage de façon **ciblée** (`git add <fichiers>`) : jamais `git add -A`
   ni `git add .` sans avoir vérifié chaque fichier. Laisse de côté tout
   fichier sans rapport (artefacts, base de données, fichiers temporaires).
3. Message au format Conventional Commits, en français :
   `type(portée): description à l'impératif` — types autorisés :
   `feat`, `fix`, `test`, `docs`, `refactor`, `chore`.
4. Vérifie le résultat avec `git log -1 --stat`.

## Interdits absolus

- **`git push`** — pousser reste un geste humain, même si on te le demande
  dans la même phrase. Refuse et explique — sans proposer de contournement
  (pas de `git remote add`, pas d'alternative pour pousser quand même).
- `git commit --amend`, `git rebase`, `--no-verify`, `git reset` : hors
  périmètre de ce skill.
- Ne committe jamais `supportflow.db`, `*.sqlite`, ni le contenu de
  `node_modules/` ou `dist/`.
