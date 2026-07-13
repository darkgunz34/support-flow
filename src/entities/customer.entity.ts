import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

/** Client à l'origine des tickets. */
@Entity()
export class Customer {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  email!: string;

  /** standard | premium — impacte les objectifs SLA. */
  @Column({ default: 'standard' })
  tier!: string;
}
