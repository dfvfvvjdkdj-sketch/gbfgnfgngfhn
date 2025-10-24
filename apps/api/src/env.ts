import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().default('4000'),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
  COOKIE_SECRET: z.string().min(16),
  SMTP_HOST: z.string(),
  SMTP_PORT: z.string(),
  SMTP_USER: z.string(),
  SMTP_PASS: z.string(),
  SMTP_FROM: z.string().email().default('codexdigitalsoftwareco@gmail.com'),
  WHATSAPP_TOKEN: z.string(),
  WHATSAPP_PHONE_ID: z.string(),
  WHATSAPP_TO_DEFAULT: z.string().default('+9660508429788'),
  S3_BUCKET: z.string().optional(),
  S3_REGION: z.string().optional(),
  S3_ACCESS_KEY_ID: z.string().optional(),
  S3_SECRET_ACCESS_KEY: z.string().optional(),
  REDIS_URL: z.string().optional(),
  ADMIN_EMAIL: z.string().email().default('codexdigitalsoftwareco@gmail.com')
});

export const env = envSchema.parse(process.env);
