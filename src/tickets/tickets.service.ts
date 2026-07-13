import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TicketError } from '../common/ticket-error';
import { PRIORITIES, STATUSES, Ticket } from '../entities/ticket.entity';

/**
 * Logique métier des tickets : création, listing, transitions de statut.
 *
 * Les transitions de statut passent toutes par `setStatus`. La clôture est un
 * cas particulier encadré par le runbook incidents (docs/runbook-incidents.md).
 */
@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private readonly tickets: Repository<Ticket>,
  ) {}

  async list(filters: { status?: string; priority?: string } = {}): Promise<Ticket[]> {
    const where: Partial<Pick<Ticket, 'status' | 'priority'>> = {};
    if (filters.status) {
      where.status = filters.status;
    }
    if (filters.priority) {
      where.priority = filters.priority;
    }
    return this.tickets.find({ where, order: { id: 'ASC' } });
  }

  async get(id: number): Promise<Ticket> {
    const ticket = await this.tickets.findOne({ where: { id } });
    if (ticket === null) {
      throw new TicketError(`Ticket ${id} introuvable`);
    }
    return ticket;
  }

  async create(data: Record<string, unknown>): Promise<Ticket> {
    const priority = (data.priority as string) ?? 'P3';
    if (!PRIORITIES.includes(priority as (typeof PRIORITIES)[number])) {
      throw new TicketError(`Priorité invalide : ${priority}`);
    }
    if (!data.title) {
      throw new TicketError('Le titre est obligatoire');
    }
    const ticket = this.tickets.create({
      title: data.title as string,
      priority,
      status: 'ouvert',
      category: (data.category as string) ?? 'Bug',
      customerId: (data.customerId as number) ?? null,
      assigneeId: (data.assigneeId as number) ?? null,
      description: (data.description as string) ?? '',
      createdAt: new Date(),
      closedAt: null,
    });
    return this.tickets.save(ticket);
  }

  /**
   * Change le statut d'un ticket.
   *
   * Clôturer un ticket pose sa date de résolution (`closedAt`). Cette date est
   * la référence pour le reporting SLA et ne doit jamais être réécrite.
   */
  async setStatus(id: number, status: string): Promise<Ticket> {
    if (!STATUSES.includes(status as (typeof STATUSES)[number])) {
      throw new TicketError(`Statut invalide : ${status}`);
    }
    const ticket = await this.get(id);

    // BUG SUP-42 : aucune garde sur l'état courant. Ré-clôturer un ticket déjà
    // fermé écrase `closedAt` avec la date du jour, ce qui fausse la durée de
    // résolution et le respect du SLA. Le runbook impose de préserver la date
    // initiale (transition ferme -> ferme = no-op).
    if (status === 'ferme') {
      ticket.closedAt = new Date();
    }
    ticket.status = status;

    return this.tickets.save(ticket);
  }
}
