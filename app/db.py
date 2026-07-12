"""Connexion SQLite et gestion des sessions.

La base vit dans supportflow.db à la racine du projet. `init_db` crée les tables
et, si la base est vide, la remplit avec un jeu de tickets de démonstration.
"""

from __future__ import annotations

from datetime import datetime, timedelta

from sqlmodel import Session, SQLModel, create_engine, select

from app.models import Agent, Customer, Ticket

DATABASE_URL = "sqlite:///supportflow.db"
engine = create_engine(DATABASE_URL, echo=False, connect_args={"check_same_thread": False})


def get_session() -> Session:
    """Dépendance FastAPI : ouvre une session le temps d'une requête."""
    with Session(engine) as session:
        yield session


def init_db() -> None:
    """Crée les tables et amorce des données si la base est vierge."""
    SQLModel.metadata.create_all(engine)
    with Session(engine) as session:
        if session.exec(select(Ticket)).first() is not None:
            return
        _seed(session)


def _seed(session: Session) -> None:
    now = datetime.utcnow()

    customers = [
        Customer(name="Acme Corp", email="ops@acme.example", tier="premium"),
        Customer(name="Globex", email="it@globex.example", tier="standard"),
    ]
    agents = [
        Agent(name="Sofia Nguyen", acronym="SN"),
        Agent(name="Marc Petit", acronym="MP"),
        Agent(name="Théo Girard", acronym="TG"),
    ]
    session.add_all(customers + agents)
    session.commit()

    tickets = [
        Ticket(title="Erreur 500 au login SSO", priority="P1", status="ouvert",
               category="Auth", customer_id=1, assignee_id=1,
               created_at=now - timedelta(hours=30),
               description="500 après redirection Okta depuis le déploiement 3.14."),
        Ticket(title="Webhook Stripe non reçu", priority="P1", status="en_cours",
               category="API", customer_id=1, assignee_id=2,
               created_at=now - timedelta(hours=3),
               description="payment_intent.succeeded plus reçu depuis 09h."),
        Ticket(title="Latence API /orders > 3s", priority="P2", status="en_cours",
               category="Perf", customer_id=2, assignee_id=2,
               created_at=now - timedelta(hours=6),
               description="p95 de /orders au-dessus de 3s aux heures de pointe."),
        Ticket(title="Endpoint API manquant dans la doc", priority="P4", status="ouvert",
               category="Doc", customer_id=2, assignee_id=None,
               created_at=now - timedelta(hours=50),
               description="DELETE /users/{id} non documenté."),
        Ticket(title="Refonte pagination liste", priority="P3", status="ferme",
               category="UI", customer_id=1, assignee_id=3,
               created_at=now - timedelta(days=6),
               closed_at=now - timedelta(days=2),
               description="Scroll infini livré en 3.13."),
    ]
    session.add_all(tickets)
    session.commit()
