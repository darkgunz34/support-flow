/**
 * Serveur MCP « Jira » simulé pour SupportFlow (bloc MCP de l'après-midi).
 *
 * Expose un backlog en dur (SUP-1 … SUP-50) via le protocole MCP, sans dépendre
 * d'un vrai Jira. Deux tickets portent les bugs du fil rouge : SUP-42 et SUP-17.
 *
 * Lancer :
 *     npm run mcp:jira        (équivaut à : npx tsx mcp/jira-sim.ts)
 *
 * Puis le brancher dans .claude/settings.json (voir GUIDE-FORMATEUR.md, bloc MCP).
 */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

interface Issue {
  key: string;
  summary: string;
  status: string;
  priority: string;
  component: string;
  description: string;
  error?: undefined;
}

interface IssueError {
  error: string;
}

// Backlog simulé. Seuls quelques tickets sont détaillés ; le reste est généré.
const ISSUES: Record<string, Issue> = {
  'SUP-42': {
    key: 'SUP-42',
    summary: "Durée de résolution aberrante après re-validation d'un ticket",
    status: 'À faire',
    priority: 'P1',
    component: 'src/tickets/tickets.service.ts',
    description:
      "Un agent re-clôture un ticket déjà fermé et sa durée de résolution passe " +
      'de 2 h à plusieurs jours dans le dashboard. ' +
      'Voir docs/runbook-incidents.md, règle de re-clôture.',
  },
  'SUP-17': {
    key: 'SUP-17',
    summary: 'Fausses alertes de dépassement SLA sur les tickets P3/P4',
    status: 'À faire',
    priority: 'P2',
    component: 'src/tickets/sla.service.ts',
    description:
      'Les tickets de priorité P3 et P4 sont signalés « SLA dépassé » à tort. ' +
      'Voir docs/glossaire-metier.md, barème SLA.',
  },
};

function genericIssue(n: number): Issue {
  return {
    key: `SUP-${n}`,
    summary: `Ticket de support #${n}`,
    status: n % 3 === 0 ? 'Terminé' : 'À faire',
    priority: ['P1', 'P2', 'P3', 'P4'][n % 4],
    component: 'src/',
    description: 'Ticket de démonstration du backlog SupportFlow.',
  };
}

export function getIssue(key: string): Issue | IssueError {
  if (key in ISSUES) {
    return ISSUES[key];
  }
  const parts = key.split('-');
  const n = Number(parts[1]);
  if (parts.length !== 2 || !Number.isInteger(n)) {
    return { error: `Clé inconnue : ${key}` };
  }
  if (n >= 1 && n <= 50) {
    return genericIssue(n);
  }
  return { error: `Clé hors backlog : ${key}` };
}

export function searchIssues(status?: string): Array<Issue | IssueError> {
  const all = Array.from({ length: 50 }, (_, i) => getIssue(`SUP-${i + 1}`));
  if (status) {
    return all.filter((i) => 'status' in i && i.status === status);
  }
  return all;
}

function asText(payload: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(payload, null, 2) }] };
}

async function main(): Promise<void> {
  const server = new McpServer({ name: 'jira-sim', version: '1.0.0' });

  server.tool(
    'jira_get_issue',
    'Récupère un ticket Jira par sa clé (ex. SUP-42).',
    { key: z.string().describe('Clé du ticket, ex. SUP-42') },
    async ({ key }) => asText(getIssue(key)),
  );

  server.tool(
    'jira_search',
    'Recherche des tickets Jira, filtrables par statut (« À faire » / « Terminé »).',
    { status: z.string().optional().describe('Statut à filtrer, optionnel') },
    async ({ status }) => asText(searchIssues(status)),
  );

  await server.connect(new StdioServerTransport());
}

void main();
