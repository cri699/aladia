import { registerAs } from '@nestjs/config';

export const microservicesConfig = registerAs('microservices', () => ({
  auth: {
    host: process.env.AUTH_SERVICE_HOST || 'localhost',
    port: parseInt(process.env.AUTH_SERVICE_PORT || '3001', 10),
  },
}));
