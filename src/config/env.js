import { config } from 'dotenv';

config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

export const {
  NODE_ENV,
  PORT,
  LOG_LEVEL,
  JWT_SECRET,
  EXPIRES_IN,
  ARCJET_KEY,
  DATABASE_URL,
} = process.env;
