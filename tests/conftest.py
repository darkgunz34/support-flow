"""Fixtures de test : une base SQLite en mémoire, isolée par test."""

from __future__ import annotations

import pytest
from sqlalchemy.pool import StaticPool
from sqlmodel import Session, SQLModel, create_engine


@pytest.fixture()
def session():
    # StaticPool : une seule connexion partagée — indispensable avec une base
    # en mémoire quand TestClient exécute les routes dans un autre thread.
    engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )
    SQLModel.metadata.create_all(engine)
    with Session(engine) as s:
        yield s
