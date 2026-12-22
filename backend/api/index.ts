import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import express, { Express } from 'express';
import helmet from 'helmet';
import { AppModule } from '../src/app.module';

let cachedApp: Express | null = null;

async function createApp(): Promise<Express> {
  if (cachedApp) return cachedApp;

  const server = express();
  const app = await NestFactory.create(AppModule, new ExpressAdapter(server));

  const configService = app.get(ConfigService);
  const apiPrefix = configService.get<string>('apiPrefix') || 'api/v1';
  const corsOrigins = configService.get<string[]>('corsOrigin') || ['http://localhost:3000'];

  app.setGlobalPrefix(apiPrefix);
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: false,
    }),
  );

  app.enableCors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (corsOrigins.includes('*') || corsOrigins.includes(origin)) {
        return callback(null, true);
      }
      try {
        const host = new URL(origin).hostname;
        if (
          host === 'godigitify.com' ||
          host.endsWith('.godigitify.com') ||
          host.endsWith('.godigitify.app') ||
          host.endsWith('.vercel.app') ||
          host.endsWith('.azurewebsites.net') ||
          host === 'localhost' ||
          host === '127.0.0.1'
        ) {
          return callback(null, true);
        }
      } catch {}
      callback(null, process.env.NODE_ENV !== 'production');
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'X-Requested-With'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Godigitify™ Platform API')
    .setDescription('Enterprise Backend REST API services for Godigitify™.')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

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

  await app.init();
  cachedApp = server;
  return server;
}

export default async function handler(req: any, res: any) {
  const app = await createApp();
  return app(req, res);
}
