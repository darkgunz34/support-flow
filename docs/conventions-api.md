# Conventions API — SupportFlow

Toutes les routes de `app/main.py` respectent les règles suivantes. Un endpoint
qui s'en écarte ne passe pas la revue.

## 1. Réponses enveloppées

Toute réponse de succès est enveloppée :

```json
{ "data": ..., "meta": { } }
```

- `data` : la ressource ou la liste demandée.
- `meta` : métadonnées (pagination, totaux). Objet vide `{}` si rien à dire, jamais absent.

## 2. Pagination des collections

Les endpoints qui renvoient une collection acceptent `?page=` (défaut 1, ≥ 1) et
`?size=` (défaut 20, entre 1 et 100). Le bloc `meta` renvoie `page`, `size`, `total`.

## 3. Forme des erreurs

Les erreurs suivent :

```json
{ "error": { "code": "snake_case_court", "message": "phrase lisible" } }
```

- `code` : identifiant machine stable (ex. `ticket_error`, `not_found`).
- `message` : destiné à un humain, en français.
- Jamais de stacktrace ni de détail interne exposé au client.

## 4. Documentation des routes

Chaque route porte :
- un `summary=` explicite (visible dans `/docs`) ;
- un `response_model` quand la forme de sortie est stable ;
- un `status_code` explicite quand il diffère de 200 (ex. `201` à la création).

## 5. Tests

Toute nouvelle route est accompagnée d'au moins un test dans `tests/`, couvrant
le cas nominal **et** au moins un cas d'erreur.

## 6. Nommage

- Ressources au pluriel : `/tickets`, `/agents`, `/customers`.
- Sous-ressources et actions : `/tickets/{id}/status`, `/tickets/{id}/sla`.
- Priorités : `P1`…`P4`. Statuts : `ouvert`, `en_cours`, `en_attente`, `ferme`.
