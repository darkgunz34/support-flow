/**
 * Tests du calcul SLA.
 *
 * Couverture PARTIELLE et volontaire : seules les priorités P1 et P2 sont
 * testées. Le barème P3/P4 n'est pas vérifié — c'est là que se cache SUP-17.
 */
import { Ticket } from '../src/entities/ticket.entity';
import { SlaService } from '../src/tickets/sla.service';

function ticket(priority: string, ageHours: number): Ticket {
  const t = new Ticket();
  t.title = 't';
  t.priority = priority;
  t.createdAt = new Date(Date.now() - ageHours * 3_600_000);
  t.closedAt = null;
  return t;
}

describe('SlaService', () => {
  const sla = new SlaService();

  it('cible P1 = 4 h', () => {
    expect(sla.targetHours('P1')).toBe(4);
  });

  it('cible P2 = 8 h', () => {
    expect(sla.targetHours('P2')).toBe(8);
  });

  it('premium divise la cible par deux', () => {
    expect(sla.targetHours('P1', true)).toBe(2);
  });

  it('P1 dans les temps', () => {
    expect(sla.slaStatus(ticket('P1', 2)).breached).toBe(false);
  });

  it('P1 en dépassement', () => {
    expect(sla.slaStatus(ticket('P1', 10)).breached).toBe(true);
  });
});
