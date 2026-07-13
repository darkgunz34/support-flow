import { Controller, Get } from '@nestjs/common';
import { envelope, Envelope } from '../common/envelope';

@Controller('health')
export class HealthController {
  /** Sonde de disponibilité. */
  @Get()
  health(): Envelope<{ status: string }> {
    return envelope({ status: 'ok' });
  }
}
