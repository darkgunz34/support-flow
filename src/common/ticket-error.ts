import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

/** Erreur métier sur un ticket (mappée en 4xx par l'API). */
export class TicketError extends Error {}

/**
 * Traduit une TicketError en réponse `{ error: { code, message } }`
 * (docs/conventions-api.md, §3). Jamais de stacktrace exposée au client.
 */
@Catch(TicketError)
export class TicketErrorFilter implements ExceptionFilter {
  catch(exception: TicketError, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    response.status(HttpStatus.BAD_REQUEST).json({
      error: { code: 'ticket_error', message: exception.message },
    });
  }
}
