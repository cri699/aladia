import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';
import { LoggerService } from '@app/core';

async function bootstrap() {
  const logger = new LoggerService();
  logger.setContext('Authentication');

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        host: process.env.AUTH_SERVICE_HOST || '0.0.0.0',
        port: parseInt(process.env.AUTH_SERVICE_PORT || '3001', 10),
      },
      logger,
    },
  );

  await app.listen();
  logger.log(
    `Authentication microservice is listening on port ${process.env.AUTH_SERVICE_PORT || 3001}`,
  );
}

bootstrap();
