/**
 * Exemple d'endpoint CONFORME aux conventions SupportFlow (format attendu).
 * Ce fichier est une référence pédagogique — il n'est pas monté dans l'app.
 */
import { Controller, Get, Query } from '@nestjs/common';
import { envelope, Envelope, PageMeta } from '../../../../src/common/envelope';
import { TicketError } from '../../../../src/common/ticket-error';

@Controller('exemples')
export class ExempleController {
  /** Liste paginée d'exemples. */
  @Get()
  list(
    @Query('page') pageRaw?: string,
    @Query('size') sizeRaw?: string,
  ): Envelope<string[]> {
    const page = pageRaw === undefined ? 1 : Number(pageRaw);
    const size = sizeRaw === undefined ? 20 : Number(sizeRaw);
    if (!Number.isInteger(page) || page < 1) {
      // §3 : erreur métier -> { error: { code, message } }
      throw new TicketError('Paramètre `page` invalide (entier ≥ 1)');
    }
    const rows = ['a', 'b', 'c'];
    const start = (page - 1) * size;
    const meta: PageMeta = { page, size, total: rows.length };
    // §1/§4 : enveloppe {data, meta}, type de retour Envelope<...> explicite.
    return envelope(rows.slice(start, start + size), meta as unknown as Record<string, unknown>);
  }
}
