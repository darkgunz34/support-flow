# Runbook incidents — SupportFlow

Procédures à suivre lors du traitement d'un incident sur les tickets.

## Transitions de statut

Les statuts valides sont `ouvert`, `en_cours`, `en_attente`, `ferme`. Toute
transition passe par `setStatus` (`src/tickets/tickets.service.ts`).

### Clôture d'un ticket

Clôturer un ticket pose sa **date de résolution** (`closed_at`). Cette date est
la référence pour deux mesures critiques :

- la **durée de résolution** (création → clôture) ;
- le **respect du SLA** (voir `glossaire-metier.md`).

### Règle de re-clôture (impact SUP-42)

> **Un ticket déjà fermé ne doit jamais être re-clôturé.**
> La date de résolution initiale (`closed_at`) doit être **préservée**.

Concrètement, une transition `ferme → ferme` est un **no-op** : le statut reste
`ferme` et `closedAt` n'est pas réécrit. Réécrire `closedAt` avec la date du
jour fausse rétroactivement la durée de résolution et fait mentir le reporting
SLA (un ticket résolu en 2 h peut apparaître résolu en 5 jours).

C'est l'incident **SUP-42** : un agent qui re-valide un ticket déjà clos voit la
durée de résolution exploser dans le dashboard.

## Réouverture

Rouvrir un ticket (`ferme → ouvert`/`en_cours`) est autorisé et **remet
`closedAt` à null** : le ticket n'est plus considéré comme résolu. Une nouvelle
clôture posera une nouvelle date — c'est le seul cas où `closedAt` change après
une première clôture.
