export interface EnvironmentVariables {
  port: number;
  nodeEnv: string;
  apiPrefix: string;
  corsOrigin: string[];
  databaseUrl: string;
  jwt: {
    secret: string;
    expiresIn: string;
    refreshSecret: string;
    refreshExpiresIn: string;
  };
  throttle: {
    ttl: number;
    limit: number;
  };
  notification: {
    adminEmail: string;
    crmWebhookUrl?: string;
  };
}

