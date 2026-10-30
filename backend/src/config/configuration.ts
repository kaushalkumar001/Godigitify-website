import { EnvironmentVariables } from './configuration.interface';

export default (): EnvironmentVariables => {
  const corsRaw = process.env.CORS_ORIGIN || 'http://localhost:3000';
  const corsOrigin = corsRaw.split(',').map((origin) => origin.trim());

  return {
    port: parseInt(process.env.PORT || '4000', 10),
    nodeEnv: process.env.NODE_ENV || 'development',
    apiPrefix: process.env.API_PREFIX || 'api/v1',
    corsOrigin,
    databaseUrl: process.env.DATABASE_URL || 'file:./dev.db',
    jwt: {
      secret: process.env.JWT_SECRET || 'godigitify_jwt_secret_dev_key_2026',
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
      refreshSecret: process.env.JWT_REFRESH_SECRET || 'godigitify_jwt_refresh_dev_key_2026',
      refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d',
    },
    throttle: {
      ttl: parseInt(process.env.THROTTLE_TTL || '60000', 10),
      limit: parseInt(process.env.THROTTLE_LIMIT || '120', 10),
    },
    notification: {
      adminEmail: process.env.NOTIFICATION_ADMIN_EMAIL || 'admin@godigitify.com',
      crmWebhookUrl: process.env.CRM_WEBHOOK_URL,
    },
  };
};

