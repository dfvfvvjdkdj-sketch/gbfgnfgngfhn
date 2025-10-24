import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import csurf from 'csurf';
import type { RequestHandler } from 'express';

export const helmetMiddleware = helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https:'],
      scriptSrc: ["'self'", "'unsafe-inline'", 'https:'],
      styleSrc: ["'self'", "'unsafe-inline'", 'https:'],
      connectSrc: ["'self'", 'https:']
    }
  },
  crossOriginEmbedderPolicy: false
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20
});

export const apiLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 120
});

export const csrfMiddleware: RequestHandler = csurf({ cookie: false });
