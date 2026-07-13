import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

/** Priorités métier : P1 (critique) → P4 (mineure). Voir docs/glossaire-metier.md. */
export const PRIORITIES = ['P1', 'P2', 'P3', 'P4'] as const;

/** Statuts d'un ticket. La transition vers "ferme" est encadrée (voir runbook-incidents.md). */
export const STATUSES = ['ouvert', 'en_cours', 'en_attente', 'ferme'] as const;

/**
 * Demande SAV.
 *
 * Les priorités et statuts sont volontairement des chaînes libres, validées à la
 * main dans les services — c'est le décor du TP, pas une démo de typage.
 */
@Entity()
export class Ticket {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;

  @Column({ default: 'P3' })
  priority!: string;

  @Column({ default: 'ouvert' })
  status!: string;

  @Column({ default: 'Bug' })
  category!: string;

  @Column({ type: 'integer', nullable: true })
  customerId!: number | null;

  @Column({ type: 'integer', nullable: true })
  assigneeId!: number | null;

  @Column({ type: 'datetime' })
  createdAt!: Date;

  /** Renseigné à la clôture. Ne doit JAMAIS être réécrit une fois posé (cf. SUP-42). */
  @Column({ type: 'datetime', nullable: true })
  closedAt!: Date | null;

  @Column({ default: '' })
  description!: string;
}
