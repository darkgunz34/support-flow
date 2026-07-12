"""Modèles de données SupportFlow (SQLModel).

Trois entités : Customer (client), Agent (agent de support), Ticket (demande SAV).
Les priorités et statuts sont volontairement des chaînes libres validées à la main
dans les services — c'est le décor du TP, pas une démo de typage.
"""

from __future__ import annotations

from datetime import datetime
from typing import Optional

from sqlmodel import Field, SQLModel

# Priorités métier : P1 (critique) → P4 (mineure). Voir docs/glossaire-metier.md.
PRIORITIES = ("P1", "P2", "P3", "P4")

# Statuts d'un ticket. La transition vers "ferme" est encadrée (voir runbook-incidents.md).
STATUSES = ("ouvert", "en_cours", "en_attente", "ferme")


class Customer(SQLModel, table=True):
    """Client à l'origine des tickets."""

    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    email: str
    tier: str = "standard"  # standard | premium — impacte les objectifs SLA


class Agent(SQLModel, table=True):
    """Agent de support qui traite les tickets."""

    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    acronym: str  # 2 lettres, ex. "SN"
    active: bool = True


class Ticket(SQLModel, table=True):
    """Demande SAV."""

    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    priority: str = "P3"
    status: str = "ouvert"
    category: str = "Bug"
    customer_id: Optional[int] = Field(default=None, foreign_key="customer.id")
    assignee_id: Optional[int] = Field(default=None, foreign_key="agent.id")
    created_at: datetime = Field(default_factory=datetime.utcnow)
    # Renseigné à la clôture. Ne doit JAMAIS être réécrit une fois posé (cf. SUP-42).
    closed_at: Optional[datetime] = None
    description: str = ""
