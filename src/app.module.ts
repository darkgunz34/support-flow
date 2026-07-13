import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Agent } from './entities/agent.entity';
import { Customer } from './entities/customer.entity';
import { Ticket } from './entities/ticket.entity';
import { HealthController } from './health/health.controller';
import { TicketsModule } from './tickets/tickets.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'supportflow.db',
      entities: [Customer, Agent, Ticket],
      // Crée les tables automatiquement au démarrage (équivalent de create_all).
      synchronize: true,
    }),
    TicketsModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
