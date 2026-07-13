import { DataSource } from 'typeorm';
import { Agent } from './entities/agent.entity';
import { Customer } from './entities/customer.entity';
import { Ticket } from './entities/ticket.entity';

/** Amorce la base avec un jeu de démonstration si elle est vierge. */
export async function seed(dataSource: DataSource): Promise<void> {
  const ticketRepo = dataSource.getRepository(Ticket);
  if ((await ticketRepo.count()) > 0) {
    return;
  }

  const now = Date.now();
  const hours = (h: number) => new Date(now - h * 3_600_000);
  const days = (d: number) => new Date(now - d * 86_400_000);

  const customerRepo = dataSource.getRepository(Customer);
  const agentRepo = dataSource.getRepository(Agent);

  await customerRepo.save([
    customerRepo.create({ name: 'Acme Corp', email: 'ops@acme.example', tier: 'premium' }),
    customerRepo.create({ name: 'Globex', email: 'it@globex.example', tier: 'standard' }),
  ]);

  await agentRepo.save([
    agentRepo.create({ name: 'Sofia Nguyen', acronym: 'SN' }),
    agentRepo.create({ name: 'Marc Petit', acronym: 'MP' }),
    agentRepo.create({ name: 'Théo Girard', acronym: 'TG' }),
  ]);

  await ticketRepo.save([
    ticketRepo.create({
      title: 'Erreur 500 au login SSO', priority: 'P1', status: 'ouvert',
      category: 'Auth', customerId: 1, assigneeId: 1, createdAt: hours(30), closedAt: null,
      description: '500 après redirection Okta depuis le déploiement 3.14.',
    }),
    ticketRepo.create({
      title: 'Webhook Stripe non reçu', priority: 'P1', status: 'en_cours',
      category: 'API', customerId: 1, assigneeId: 2, createdAt: hours(3), closedAt: null,
      description: 'payment_intent.succeeded plus reçu depuis 09h.',
    }),
    ticketRepo.create({
      title: 'Latence API /orders > 3s', priority: 'P2', status: 'en_cours',
      category: 'Perf', customerId: 2, assigneeId: 2, createdAt: hours(6), closedAt: null,
      description: 'p95 de /orders au-dessus de 3s aux heures de pointe.',
    }),
    ticketRepo.create({
      title: 'Endpoint API manquant dans la doc', priority: 'P4', status: 'ouvert',
      category: 'Doc', customerId: 2, assigneeId: null, createdAt: hours(50), closedAt: null,
      description: 'DELETE /users/{id} non documenté.',
    }),
    ticketRepo.create({
      title: 'Refonte pagination liste', priority: 'P3', status: 'ferme',
      category: 'UI', customerId: 1, assigneeId: 3, createdAt: days(6), closedAt: days(2),
      description: 'Scroll infini livré en 3.13.',
    }),
  ]);
}
