// VQuant Config Package
// Configuration and environment settings for the VQuant Fintech Platform

export interface AppConfig {
  app: {
    name: string;
    version: string;
    env: 'development' | 'staging' | 'production';
  };
  api: {
    port: number;
    baseUrl: string;
  };
  database: {
    host: string;
    port: number;
    name: string;
  };
  security: {
    jwtSecret: string;
    jwtExpiresIn: string;
  };
}

export const defaultConfig: AppConfig = {
  app: {
    name: 'VQuant',
    version: '1.0.0',
    env: (process.env.NODE_ENV as any) || 'development',
  },
  api: {
    port: parseInt(process.env.PORT || '3001', 10),
    baseUrl: process.env.API_BASE_URL || 'http://localhost:3001',
  },
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    name: process.env.DB_NAME || 'vquant',
  },
  security: {
    jwtSecret: process.env.JWT_SECRET || 'your-secret-key-change-in-production',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '24h',
  },
};

export function getConfig(): AppConfig {
  return defaultConfig;
}

export function isDevelopment(): boolean {
  return defaultConfig.app.env === 'development';
}

export function isProduction(): boolean {
  return defaultConfig.app.env === 'production';
}


