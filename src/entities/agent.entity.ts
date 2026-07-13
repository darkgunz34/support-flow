import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

/** Agent de support qui traite les tickets. */
@Entity()
export class Agent {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  /** 2 lettres, ex. "SN". */
  @Column()
  acronym!: string;

  @Column({ default: true })
  active!: boolean;
}
