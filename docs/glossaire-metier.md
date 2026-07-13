# Glossaire métier — SupportFlow

## Ticket
Une demande de support émise par un **client** (`Customer`), traitée par un
**agent** (`Agent`). Cycle de vie : `ouvert` → `en_cours` → (`en_attente`) → `ferme`.

## Priorités

| Code | Libellé   | Exemple |
|------|-----------|---------|
| P1   | Critique  | Service indisponible, perte de données |
| P2   | Haute     | Fonction majeure dégradée |
| P3   | Moyenne   | Gêne contournable |
| P4   | Mineure   | Cosmétique, documentation |

## SLA (Service Level Agreement)

Délai de résolution **cible** par priorité, à respecter entre la création et la
clôture du ticket :

| Priorité | Délai cible |
|----------|-------------|
| P1       | 4 h         |
| P2       | 8 h         |
| P3       | 24 h        |
| P4       | 72 h        |

- Un client **premium** bénéficie d'un délai réduit de **moitié** (P1 premium = 2 h).
- Un ticket est **en dépassement** (`breached`) quand le temps écoulé dépasse le
  délai cible de sa priorité.
- Le calcul vit dans `src/tickets/sla.service.ts`.

> **Attention (SUP-17)** : le barème ci-dessus s'applique aux **quatre** priorités.
> Un calcul qui ne distingue que P1/P2 et applique un délai par défaut à P3/P4
> est faux : il déclenche de fausses alertes de dépassement sur les tickets
> moyens et mineurs.

## Tier client
`standard` (délai SLA nominal) ou `premium` (délai réduit de moitié).
