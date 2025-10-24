import express from 'express';
import cors from 'cors';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { env } from './env';
import { helmetMiddleware, apiLimiter } from './middleware/security';
import authRouter from './routes/auth';
import inquiriesRouter from './routes/inquiries';
import adminRouter from './routes/admin';
import userRouter from './routes/user';
import publicRouter from './routes/public';
import uploadRouter from './routes/upload';

const app = express();

app.use(morgan('combined'));
app.use(helmetMiddleware);
app.use(cors({ origin: true, credentials: true }));
app.use(compression());
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use('/auth', apiLimiter, authRouter);
app.use('/inquiries', apiLimiter, inquiriesRouter);
app.use('/admin', apiLimiter, adminRouter);
app.use('/user', apiLimiter, userRouter);
app.use('/public', apiLimiter, publicRouter);
app.use('/upload', apiLimiter, uploadRouter);

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(Number(env.PORT), () => {
  console.log(`API listening on port ${env.PORT}`);
});
