import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';

import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('GodigitifyBootstrap');
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('port') || 4000;
  const apiPrefix = configService.get<string>('apiPrefix') || 'api/v1';
  const corsOrigins = configService.get<string[]>('corsOrigin') || ['http://localhost:3000'];

  // Global prefix
  app.setGlobalPrefix(apiPrefix);

  // Enable graceful shutdown hooks for Docker / Kubernetes / Azure App Service
  app.enableShutdownHooks();

  // Security headers
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: false,
    }),
  );

  // CORS - Production Ready Domain Matching
  app.enableCors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or server-to-server)
      if (!origin) return callback(null, true);

      // Explicit wildcard
      if (corsOrigins.includes('*')) return callback(null, true);

      // Exact origin match
      if (corsOrigins.includes(origin)) return callback(null, true);

      // Domain pattern match (godigitify.com, azurewebsites.net, localhost)
      try {
        const url = new URL(origin);
        const host = url.hostname;
        if (
          host === 'godigitify.com' ||
          host.endsWith('.godigitify.com') ||
          host.endsWith('.godigitify.app') ||
          host.endsWith('.azurewebsites.net') ||
          host === 'localhost' ||
          host === '127.0.0.1'
        ) {
          return callback(null, true);
        }
      } catch {}

      // Reject non-allowed origins in strict production, allow otherwise
      if (process.env.NODE_ENV === 'production') {
        logger.warn(`Blocked CORS request from origin: ${origin}`);
        callback(null, false);
      } else {
        callback(null, true);
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With'],
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // OpenAPI / Swagger Documentation
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Godigitify™ Platform API')
    .setDescription(
      'Enterprise Backend REST API services for Godigitify™ web builder, CRM inquiry pipeline, bookings, and customer workflows.',
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .addTag('Authentication', 'User login, registration, passwordless magic links & token management')
    .addTag('Users Management', 'Administrative user listing and profile modification')
    .addTag('Contact & Inquiries', 'Customer inquiry submissions, whitepaper requests, and CRM pipeline')
    .addTag('Newsletter & Lead Capture', 'Subscriber lead capture and newsletter management')
    .addTag('Projects & Workspaces', 'Multi-tenant site scaffolding and onboarding builder')
    .addTag('Bookings & Consultations', 'Appointment scheduling and calendar reservation')
    .addTag('Careers & Opportunities', 'Job openings and applicant recruitment')
    .addTag('Products & Services Catalog', 'Godigitify solutions, features, and service offerings')
    .addTag('System & Health', 'Health check, uptime, and business metrics')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'Godigitify™ API Documentation',
    customCss: '.swagger-ui .topbar { display: none }',
  });

  const httpAdapter = app.getHttpAdapter();
  httpAdapter.get('/', (_req: any, res: any) => {
    res.status(200).json({
      status: 'ok',
      service: 'Godigitify Platform API',
      version: '1.0.0',
      docs: '/api/docs',
      health: `/${apiPrefix}/health`,
    });
  });

  await app.listen(port, '0.0.0.0');
  logger.log(`🚀 Godigitify Backend Server running at: http://0.0.0.0:${port}/${apiPrefix}`);
  logger.log(`📖 Swagger Documentation available at: http://localhost:${port}/api/docs`);
}

bootstrap();

