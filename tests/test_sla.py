"""Tests du calcul SLA.

Couverture PARTIELLE et volontaire : seules les priorités P1 et P2 sont testées.
Le barème P3/P4 n'est pas vérifié — c'est là que se cache SUP-17.
"""

from __future__ import annotations

from datetime import datetime, timedelta

from app.models import Ticket
from app.services import sla


def _ticket(priority: str, age_hours: float) -> Ticket:
    return Ticket(
        title="t",
        priority=priority,
        created_at=datetime.utcnow() - timedelta(hours=age_hours),
    )


def test_target_hours_p1():
    assert sla.target_hours("P1") == 4


def test_target_hours_p2():
    assert sla.target_hours("P2") == 8


def test_premium_halves_target():
    assert sla.target_hours("P1", premium=True) == 2


def test_p1_within_sla():
    status = sla.sla_status(_ticket("P1", age_hours=2))
    assert status["breached"] is False


def test_p1_breached():
    status = sla.sla_status(_ticket("P1", age_hours=10))
    assert status["breached"] is True
