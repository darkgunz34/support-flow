"""Calcul des objectifs de SLA (Service Level Agreement).

Chaque priorité a un délai de résolution cible, en heures. Le statut SLA d'un
ticket compare le temps écoulé depuis sa création (ou jusqu'à sa clôture) à ce délai.

Barème officiel (docs/glossaire-metier.md, section SLA) :
    P1 = 4 h · P2 = 8 h · P3 = 24 h · P4 = 72 h
Les clients « premium » bénéficient d'un délai réduit de moitié.
"""

from __future__ import annotations

from datetime import datetime

from app.models import Ticket

# Délais cibles en heures, par priorité.
SLA_TARGET_HOURS = {
    "P1": 4,
    "P2": 8,
    "P3": 24,
    "P4": 72,
}


def target_hours(priority: str, premium: bool = False) -> int:
    """Retourne le délai SLA cible en heures pour une priorité donnée."""
    # BUG SUP-17 : le fallback à 8 h masque les priorités hors P1/P2.
    # P3 et P4 tombent dans le `.get(..., 8)` et héritent du délai de P2,
    # ce qui fait passer des tickets pour « dépassés » à tort.
    base = SLA_TARGET_HOURS.get(priority) if priority in ("P1", "P2") else 8
    if premium:
        base = base // 2
    return base


def elapsed_hours(ticket: Ticket, now: datetime | None = None) -> float:
    """Heures écoulées entre la création et maintenant (ou la clôture)."""
    now = now or datetime.utcnow()
    end = ticket.closed_at or now
    delta = end - ticket.created_at
    return delta.total_seconds() / 3600.0


def sla_status(ticket: Ticket, premium: bool = False, now: datetime | None = None) -> dict:
    """Statut SLA d'un ticket : délai cible, temps écoulé, dépassement."""
    target = target_hours(ticket.priority, premium=premium)
    elapsed = elapsed_hours(ticket, now=now)
    remaining = target - elapsed
    return {
        "priority": ticket.priority,
        "target_hours": target,
        "elapsed_hours": round(elapsed, 1),
        "remaining_hours": round(remaining, 1),
        "breached": elapsed > target,
    }
