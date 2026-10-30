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

  // Security headers
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: false,
    }),
  );

  // CORS
  app.enableCors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl) or in configured list
      if (!origin || corsOrigins.includes(origin) || corsOrigins.includes('*')) {
        callback(null, true);
      } else {
        callback(null, true); // Permissive in dev, customize per env
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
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

  await app.listen(port);
  logger.log(`🚀 Godigitify Backend Server running at: http://localhost:${port}/${apiPrefix}`);
  logger.log(`📖 Swagger Documentation available at: http://localhost:${port}/api/docs`);
}

bootstrap();

