import { Injectable } from '@nestjs/common';
import { Ticket } from '../entities/ticket.entity';

/**
 * Calcul des objectifs de SLA (Service Level Agreement).
 *
 * Barème officiel (docs/glossaire-metier.md, section SLA) :
 *     P1 = 4 h · P2 = 8 h · P3 = 24 h · P4 = 72 h
 * Les clients « premium » bénéficient d'un délai réduit de moitié.
 */

/** Délais cibles en heures, par priorité. */
export const SLA_TARGET_HOURS: Record<string, number> = {
  P1: 4,
  P2: 8,
  P3: 24,
  P4: 72,
};

export interface SlaStatus {
  priority: string;
  targetHours: number;
  elapsedHours: number;
  remainingHours: number;
  breached: boolean;
}

@Injectable()
export class SlaService {
  /** Retourne le délai SLA cible en heures pour une priorité donnée. */
  targetHours(priority: string, premium = false): number {
    // BUG SUP-17 : le fallback à 8 h masque les priorités hors P1/P2.
    // P3 et P4 tombent dans le `?? 8` et héritent du délai de P2, ce qui fait
    // passer des tickets pour « dépassés » à tort.
    let base = priority === 'P1' || priority === 'P2' ? SLA_TARGET_HOURS[priority] : 8;
    if (premium) {
      base = Math.floor(base / 2);
    }
    return base;
  }

  /** Heures écoulées entre la création et maintenant (ou la clôture). */
  elapsedHours(ticket: Ticket, now: Date = new Date()): number {
    const end = ticket.closedAt ?? now;
    const deltaMs = end.getTime() - ticket.createdAt.getTime();
    return deltaMs / 3_600_000;
  }

  /** Statut SLA d'un ticket : délai cible, temps écoulé, dépassement. */
  slaStatus(ticket: Ticket, premium = false, now: Date = new Date()): SlaStatus {
    const target = this.targetHours(ticket.priority, premium);
    const elapsed = this.elapsedHours(ticket, now);
    const remaining = target - elapsed;
    return {
      priority: ticket.priority,
      targetHours: target,
      elapsedHours: Math.round(elapsed * 10) / 10,
      remainingHours: Math.round(remaining * 10) / 10,
      breached: elapsed > target,
    };
  }
}
