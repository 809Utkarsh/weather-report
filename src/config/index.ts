import dotenv from 'dotenv';
dotenv.config();

interface Config {
  port: number;
  nodeEnv: string;
  databaseUrl: string;
  frontendUrl: string;
  weatherApi: {
    baseUrl: string;
    cacheDuration: number;
  };
  logging: {
    level: string;
  };
}

export const config: Config = {
  port: parseInt(process.env.PORT || '5000', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  databaseUrl: process.env.DATABASE_URL || '',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  weatherApi: {
    baseUrl: 'https://api.open-meteo.com/v1/forecast',
    cacheDuration: 30 * 60 * 1000, // 30 minutes
  },
  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
};
