"""API SupportFlow (FastAPI).

Les endpoints suivent les conventions de l'équipe (docs/conventions-api.md) :
réponses enveloppées {data, meta}, pagination sur les collections, forme d'erreur
{error: {code, message}}, summary + response_model sur chaque route.
"""

from __future__ import annotations

from contextlib import asynccontextmanager
from typing import Optional

from fastapi import Depends, FastAPI, Query
from fastapi.responses import JSONResponse
from sqlmodel import Session

from app.db import get_session, init_db
from app.services import sla, tickets
from app.services.tickets import TicketError


@asynccontextmanager
async def lifespan(_app: FastAPI):
    init_db()
    yield


app = FastAPI(title="SupportFlow", version="1.0.0", lifespan=lifespan)


@app.exception_handler(TicketError)
def _ticket_error_handler(_request, exc: TicketError) -> JSONResponse:
    """Traduit une erreur métier en réponse {error: {code, message}}."""
    return JSONResponse(
        status_code=400,
        content={"error": {"code": "ticket_error", "message": str(exc)}},
    )


def envelope(data, meta: Optional[dict] = None) -> dict:
    """Enveloppe standard des réponses de l'API."""
    return {"data": data, "meta": meta or {}}


@app.get("/health", summary="Sonde de disponibilité")
def health() -> dict:
    return envelope({"status": "ok"})


@app.get("/tickets", summary="Liste paginée des tickets")
def list_tickets_route(
    session: Session = Depends(get_session),
    status: Optional[str] = None,
    priority: Optional[str] = None,
    page: int = Query(1, ge=1),
    size: int = Query(20, ge=1, le=100),
) -> dict:
    rows = tickets.list_tickets(session, status=status, priority=priority)
    total = len(rows)
    start = (page - 1) * size
    page_rows = rows[start : start + size]
    return envelope(
        [r.model_dump() for r in page_rows],
        {"page": page, "size": size, "total": total},
    )


@app.get("/tickets/{ticket_id}", summary="Détail d'un ticket")
def get_ticket_route(ticket_id: int, session: Session = Depends(get_session)) -> dict:
    ticket = tickets.get_ticket(session, ticket_id)
    return envelope(ticket.model_dump())


@app.post("/tickets", summary="Crée un ticket", status_code=201)
def create_ticket_route(payload: dict, session: Session = Depends(get_session)) -> dict:
    ticket = tickets.create_ticket(session, payload)
    return envelope(ticket.model_dump())


@app.patch("/tickets/{ticket_id}/status", summary="Change le statut d'un ticket")
def set_status_route(ticket_id: int, payload: dict,
                     session: Session = Depends(get_session)) -> dict:
    ticket = tickets.set_status(session, ticket_id, payload["status"])
    return envelope(ticket.model_dump())


@app.get("/tickets/{ticket_id}/sla", summary="Statut SLA d'un ticket")
def sla_route(ticket_id: int, session: Session = Depends(get_session)) -> dict:
    ticket = tickets.get_ticket(session, ticket_id)
    return envelope(sla.sla_status(ticket))
