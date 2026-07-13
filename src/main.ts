import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from './app.module';
import { TicketErrorFilter } from './common/ticket-error';
import { seed } from './seed';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  // Erreurs métier -> { error: { code, message } } (docs/conventions-api.md, §3).
  app.useGlobalFilters(new TicketErrorFilter());

  // Amorce la base au démarrage si elle est vierge.
  await seed(app.get(DataSource));

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`SupportFlow à l'écoute sur http://127.0.0.1:${port}`);
}

void bootstrap();
