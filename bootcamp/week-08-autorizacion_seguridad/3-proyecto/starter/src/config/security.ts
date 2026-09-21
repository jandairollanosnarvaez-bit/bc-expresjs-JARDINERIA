import rateLimit from 'express-rate-limit';
import cors, { CorsOptions } from 'cors';
import { Request, Response } from 'express';

const rateLimitHandler = (_req: Request, res: Response) => {
  res.setHeader('RateLimit-Remaining', '0');
  res.status(429).json({ error: 'Too many requests, please try again later' });
};

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: rateLimitHandler,
});

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (_req, res) => {
    res.setHeader('RateLimit-Remaining', '0');
    res.status(429).json({ error: 'Too many login attempts, please try again later' });
  },
});

const ALLOWED_ORIGINS = [
  'http://localhost:5173',
  'http://localhost:3001',
];

export const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error(`CORS blocked: origin ${origin} not allowed`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

export function exposeRateLimitRemaining(req: Request, res: Response, next: () => void): void {
  const rate = (req as Request & { rateLimit?: { remaining: number } }).rateLimit;
  if (rate) {
    res.setHeader('RateLimit-Remaining', String(rate.remaining));
  }
  next();
}
