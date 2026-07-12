"""Logique métier des tickets : création, listing, transitions de statut.

Les transitions de statut passent toutes par `set_status`. La clôture est un cas
particulier encadré par le runbook incidents (docs/runbook-incidents.md).
"""

from __future__ import annotations

from datetime import datetime
from typing import Optional

from sqlmodel import Session, select

from app.models import PRIORITIES, STATUSES, Ticket


class TicketError(Exception):
    """Erreur métier sur un ticket (mappée en 4xx par l'API)."""


def list_tickets(session: Session, status: Optional[str] = None,
                 priority: Optional[str] = None) -> list[Ticket]:
    query = select(Ticket)
    if status:
        query = query.where(Ticket.status == status)
    if priority:
        query = query.where(Ticket.priority == priority)
    return list(session.exec(query))


def get_ticket(session: Session, ticket_id: int) -> Ticket:
    ticket = session.get(Ticket, ticket_id)
    if ticket is None:
        raise TicketError(f"Ticket {ticket_id} introuvable")
    return ticket


def create_ticket(session: Session, data: dict) -> Ticket:
    priority = data.get("priority", "P3")
    if priority not in PRIORITIES:
        raise TicketError(f"Priorité invalide : {priority}")
    ticket = Ticket(
        title=data["title"],
        priority=priority,
        status="ouvert",
        category=data.get("category", "Bug"),
        customer_id=data.get("customer_id"),
        assignee_id=data.get("assignee_id"),
        description=data.get("description", ""),
    )
    session.add(ticket)
    session.commit()
    session.refresh(ticket)
    return ticket


def set_status(session: Session, ticket_id: int, status: str) -> Ticket:
    """Change le statut d'un ticket.

    Clôturer un ticket pose sa date de résolution (`closed_at`). Cette date est
    la référence pour le reporting SLA et ne doit jamais être réécrite.
    """
    if status not in STATUSES:
        raise TicketError(f"Statut invalide : {status}")
    ticket = get_ticket(session, ticket_id)

    # BUG SUP-42 : aucune garde sur l'état courant. Ré-clôturer un ticket déjà
    # fermé écrase `closed_at` avec la date du jour, ce qui fausse la durée de
    # résolution et le respect du SLA. Le runbook impose de préserver la date
    # initiale (transition ferme -> ferme = no-op).
    if status == "ferme":
        ticket.closed_at = datetime.utcnow()
    ticket.status = status

    session.add(ticket)
    session.commit()
    session.refresh(ticket)
    return ticket
