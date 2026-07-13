/**
 * Tests des tickets : création, listing, transition simple.
 *
 * Couverture PARTIELLE : la ré-clôture d'un ticket déjà fermé n'est pas testée —
 * c'est là que se cache SUP-42.
 */
import { DataSource } from 'typeorm';
import { TicketError } from '../src/common/ticket-error';
import { Ticket } from '../src/entities/ticket.entity';
import { TicketsService } from '../src/tickets/tickets.service';

describe('TicketsService', () => {
  let dataSource: DataSource;
  let service: TicketsService;

  beforeEach(async () => {
    dataSource = new DataSource({
      type: 'better-sqlite3',
      database: ':memory:',
      entities: [Ticket],
      synchronize: true,
    });
    await dataSource.initialize();
    service = new TicketsService(dataSource.getRepository(Ticket));
  });

  afterEach(async () => {
    await dataSource.destroy();
  });

  it('crée un ticket ouvert', async () => {
    const t = await service.create({ title: 'Souci login', priority: 'P2' });
    expect(t.id).toBeDefined();
    expect(t.status).toBe('ouvert');
  });

  it('rejette une priorité invalide', async () => {
    await expect(service.create({ title: 'x', priority: 'P9' })).rejects.toBeInstanceOf(
      TicketError,
    );
  });

  it('filtre le listing par statut', async () => {
    await service.create({ title: 'a', priority: 'P1' });
    await service.create({ title: 'b', priority: 'P2' });
    const ouverts = await service.list({ status: 'ouvert' });
    expect(ouverts).toHaveLength(2);
  });

  it('pose closedAt à la clôture', async () => {
    const t = await service.create({ title: 'à fermer', priority: 'P2' });
    const closed = await service.setStatus(t.id, 'ferme');
    expect(closed.status).toBe('ferme');
    expect(closed.closedAt).not.toBeNull();
  });
});
