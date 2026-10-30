import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Godigitify Backend API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api/v1');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/v1/health - should return platform status ok', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/health')
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe('ok');
    expect(response.body.data.services.database.status).toBe('ok');
  });

  it('POST /api/v1/contact - should submit contact inquiry', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/v1/contact')
      .send({
        firstName: 'Elena',
        lastName: 'Rostova',
        email: 'elena.rostova@techcorp.io',
        message: 'Interested in partnering with Godigitify for enterprise AI agent integration.',
        inquiryType: 'Publication',
        inquiryTitle: 'Autonomous Multi-Agent AI Frameworks',
        agreeComm: true,
        agreeConsent: true,
      })
      .expect(201);

    expect(response.body.success).toBe(true);
    expect(response.body.data.message).toBeDefined();
    expect(response.body.data.inquiryId).toBeDefined();
  });

  it('POST /api/v1/newsletter/subscribe - should register newsletter subscriber', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/v1/newsletter/subscribe')
      .send({
        email: `subscriber_${Date.now()}@domain.com`,
        source: 'footer',
      })
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data.message).toBeDefined();
  });

  it('GET /api/v1/catalog - should return services and catalog', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/catalog')
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  it('GET /api/v1/careers/jobs - should return active job listings', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/careers/jobs')
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(Array.isArray(response.body.data)).toBe(true);
    expect(response.body.data.length).toBeGreaterThan(0);
  });

  it('GET /api/v1/projects/check-subdomain - should check subdomain availability', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/v1/projects/check-subdomain?subdomain=uniquebrand2026')
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data.subdomain).toBe('uniquebrand2026');
    expect(response.body.data.available).toBe(true);
  });

  it('POST /api/v1/auth/login - should authenticate seeded admin user', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({
        email: 'admin@godigitify.com',
        password: 'GodigitifyAdmin2026!',
      })
      .expect(200);

    expect(response.body.success).toBe(true);
    expect(response.body.data.accessToken).toBeDefined();
    expect(response.body.data.user.role).toBe('ADMIN');
  });
});

