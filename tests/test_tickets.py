"""Tests des tickets : création, listing, transition simple.

Couverture PARTIELLE : la ré-clôture d'un ticket déjà fermé n'est pas testée —
c'est là que se cache SUP-42.
"""

from __future__ import annotations

import pytest

from app.services import tickets
from app.services.tickets import TicketError


def test_create_ticket(session):
    t = tickets.create_ticket(session, {"title": "Souci login", "priority": "P2"})
    assert t.id is not None
    assert t.status == "ouvert"


def test_create_rejects_bad_priority(session):
    with pytest.raises(TicketError):
        tickets.create_ticket(session, {"title": "x", "priority": "P9"})


def test_list_filters_by_status(session):
    tickets.create_ticket(session, {"title": "a", "priority": "P1"})
    tickets.create_ticket(session, {"title": "b", "priority": "P2"})
    ouverts = tickets.list_tickets(session, status="ouvert")
    assert len(ouverts) == 2


def test_close_sets_closed_at(session):
    t = tickets.create_ticket(session, {"title": "à fermer", "priority": "P2"})
    closed = tickets.set_status(session, t.id, "ferme")
    assert closed.status == "ferme"
    assert closed.closed_at is not None
