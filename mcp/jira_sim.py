"""Serveur MCP « Jira » simulé pour SupportFlow (bloc MCP de l'après-midi).

Expose un backlog en dur (SUP-1 … SUP-50) via le protocole MCP, sans dépendre
d'un vrai Jira. Deux tickets portent les bugs du fil rouge : SUP-42 et SUP-17.

Lancer (nécessite `pip install mcp`) :
    python mcp/jira_sim.py

Puis le brancher dans .claude/settings.json (voir GUIDE-FORMATEUR.md, bloc MCP).
"""

from __future__ import annotations

# Backlog simulé. Seuls quelques tickets sont détaillés ; le reste est généré.
ISSUES: dict[str, dict] = {
    "SUP-42": {
        "key": "SUP-42",
        "summary": "Durée de résolution aberrante après re-validation d'un ticket",
        "status": "À faire",
        "priority": "P1",
        "component": "services/tickets.py",
        "description": (
            "Un agent re-clôture un ticket déjà fermé et sa durée de résolution "
            "passe de 2 h à plusieurs jours dans le dashboard. "
            "Voir docs/runbook-incidents.md, règle de re-clôture."
        ),
    },
    "SUP-17": {
        "key": "SUP-17",
        "summary": "Fausses alertes de dépassement SLA sur les tickets P3/P4",
        "status": "À faire",
        "priority": "P2",
        "component": "services/sla.py",
        "description": (
            "Les tickets de priorité P3 et P4 sont signalés « SLA dépassé » à tort. "
            "Voir docs/glossaire-metier.md, barème SLA."
        ),
    },
}


def _generic_issue(n: int) -> dict:
    return {
        "key": f"SUP-{n}",
        "summary": f"Ticket de support #{n}",
        "status": "Terminé" if n % 3 == 0 else "À faire",
        "priority": ["P1", "P2", "P3", "P4"][n % 4],
        "component": "app/",
        "description": "Ticket de démonstration du backlog SupportFlow.",
    }


def get_issue(key: str) -> dict:
    """Retourne un ticket du backlog, réel ou généré."""
    if key in ISSUES:
        return ISSUES[key]
    try:
        n = int(key.split("-")[1])
    except (IndexError, ValueError):
        return {"error": f"Clé inconnue : {key}"}
    if 1 <= n <= 50:
        return _generic_issue(n)
    return {"error": f"Clé hors backlog : {key}"}


def search_issues(status: str | None = None) -> list[dict]:
    """Liste le backlog SUP-1..SUP-50, filtrable par statut."""
    all_issues = [get_issue(f"SUP-{n}") for n in range(1, 51)]
    if status:
        return [i for i in all_issues if i.get("status") == status]
    return all_issues


def _build_server():
    """Construit le serveur FastMCP (import paresseux : `pip install mcp`)."""
    from mcp.server.fastmcp import FastMCP

    server = FastMCP("jira-sim")

    @server.tool()
    def jira_get_issue(key: str) -> dict:
        """Récupère un ticket Jira par sa clé (ex. SUP-42)."""
        return get_issue(key)

    @server.tool()
    def jira_search(status: str | None = None) -> list[dict]:
        """Recherche des tickets Jira, filtrables par statut."""
        return search_issues(status)

    return server


if __name__ == "__main__":
    _build_server().run()
