import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { TicketError } from '../common/ticket-error';
import { envelope, Envelope, PageMeta } from '../common/envelope';
import { SlaService, SlaStatus } from './sla.service';
import { TicketsService } from './tickets.service';
import { Ticket } from '../entities/ticket.entity';

/** Parse et valide un paramètre de pagination (docs/conventions-api.md, §2). */
function parsePagination(pageRaw?: string, sizeRaw?: string): { page: number; size: number } {
  const page = pageRaw === undefined ? 1 : Number(pageRaw);
  const size = sizeRaw === undefined ? 20 : Number(sizeRaw);
  if (!Number.isInteger(page) || page < 1) {
    throw new TicketError('Paramètre `page` invalide (entier ≥ 1)');
  }
  if (!Number.isInteger(size) || size < 1 || size > 100) {
    throw new TicketError('Paramètre `size` invalide (entier entre 1 et 100)');
  }
  return { page, size };
}

@Controller('tickets')
export class TicketsController {
  constructor(
    private readonly tickets: TicketsService,
    private readonly sla: SlaService,
  ) {}

  /** Liste paginée des tickets. */
  @Get()
  async list(
    @Query('status') status?: string,
    @Query('priority') priority?: string,
    @Query('page') pageRaw?: string,
    @Query('size') sizeRaw?: string,
  ): Promise<Envelope<Ticket[]>> {
    const { page, size } = parsePagination(pageRaw, sizeRaw);
    const rows = await this.tickets.list({ status, priority });
    const total = rows.length;
    const start = (page - 1) * size;
    const pageRows = rows.slice(start, start + size);
    const meta: PageMeta = { page, size, total };
    return envelope(pageRows, meta as unknown as Record<string, unknown>);
  }

  /** Détail d'un ticket. */
  @Get(':id')
  async get(@Param('id', ParseIntPipe) id: number): Promise<Envelope<Ticket>> {
    return envelope(await this.tickets.get(id));
  }

  /** Crée un ticket. */
  @Post()
  @HttpCode(201)
  async create(@Body() body: Record<string, unknown>): Promise<Envelope<Ticket>> {
    return envelope(await this.tickets.create(body));
  }

  /** Change le statut d'un ticket. */
  @Patch(':id/status')
  async setStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { status?: string },
  ): Promise<Envelope<Ticket>> {
    if (!body.status) {
      throw new TicketError('Champ `status` manquant');
    }
    return envelope(await this.tickets.setStatus(id, body.status));
  }

  /** Statut SLA d'un ticket. */
  @Get(':id/sla')
  async slaStatus(@Param('id', ParseIntPipe) id: number): Promise<Envelope<SlaStatus>> {
    const ticket = await this.tickets.get(id);
    return envelope(this.sla.slaStatus(ticket));
  }
}
