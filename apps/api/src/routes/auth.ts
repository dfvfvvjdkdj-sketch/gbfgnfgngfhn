import { Router } from 'express';
import { prisma } from '../prisma';
import { z } from 'zod';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import { env } from '../env';
import { sendMail } from '../utils/mailer';
import { authenticator } from 'otplib';

const router = Router();

const signupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  country: z.string().optional()
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  token: z.string().optional() // 2FA otp
});

router.post('/signup', async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const { name, email, password, country } = parsed.data;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(409).json({ error: 'Email already registered' });
  const passwordHash = await argon2.hash(password);
  const role = email === env.ADMIN_EMAIL ? 'ADMIN' : 'USER';
  const user = await prisma.user.create({ data: { name, email, passwordHash, country, role: role as any } });
  const token = jwt.sign({ sub: user.id, email: user.email, role: user.role }, env.JWT_SECRET, { expiresIn: '15m' });
  const verifyToken = jwt.sign({ sub: user.id, email: user.email }, env.JWT_SECRET, { expiresIn: '24h' });
  const verifyLink = `${req.headers.origin ?? ''}/verify-email?token=${verifyToken}`;
  await sendMail({
    to: user.email,
    subject: 'Verify your email — CodeX Digital Software Co',
    html: `<p>Welcome to CodeX Digital Software Co.</p><p>Please verify your email: <a href="${verifyLink}">Verify Email</a></p>`
  });
  return res.json({ token });
});

router.post('/login', async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const { email, password, token } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await argon2.verify(user.passwordHash, password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  if (user.twoFASecret) {
    if (!token || !authenticator.verify({ secret: user.twoFASecret, token })) {
      return res.status(401).json({ error: 'Invalid 2FA code' });
    }
  }
  const jwtToken = jwt.sign({ sub: user.id, email: user.email, role: user.role }, env.JWT_SECRET, { expiresIn: '7d' });
  return res.json({ token: jwtToken });
});

router.post('/enable-2fa', async (req, res) => {
  const auth = (req as any).auth as { sub: string } | undefined;
  if (!auth) return res.status(401).json({ error: 'Unauthorized' });
  const secret = authenticator.generateSecret();
  const otpauth = authenticator.keyuri(req.body.email ?? 'user', 'CodeX Digital Software Co', secret);
  await prisma.user.update({ where: { id: auth.sub }, data: { twoFASecret: secret } });
  return res.json({ otpauth });
});

router.post('/verify-2fa', async (req, res) => {
  const auth = (req as any).auth as { sub: string } | undefined;
  if (!auth) return res.status(401).json({ error: 'Unauthorized' });
  const { token } = req.body as { token: string };
  const user = await prisma.user.findUnique({ where: { id: auth.sub } });
  if (!user?.twoFASecret) return res.status(400).json({ error: '2FA not enabled' });
  const ok = authenticator.verify({ secret: user.twoFASecret, token });
  res.json({ ok });
});

router.post('/request-password-reset', async (req, res) => {
  const { email } = req.body as { email: string };
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.json({ ok: true });
  const token = jwt.sign({ sub: user.id }, env.JWT_SECRET, { expiresIn: '1h' });
  const link = `${req.headers.origin ?? ''}/auth/reset?token=${token}`;
  await sendMail({ to: email, subject: 'Password reset — CodeX Digital Software Co', html: `<p>Reset your password: <a href="${link}">Reset</a></p>` });
  res.json({ ok: true });
});

router.post('/reset-password', async (req, res) => {
  const { token, password } = req.body as { token: string; password: string };
  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as any;
    const passwordHash = await argon2.hash(password);
    await prisma.user.update({ where: { id: payload.sub }, data: { passwordHash } });
    res.json({ ok: true });
  } catch {
    res.status(400).json({ error: 'Invalid token' });
  }
});

router.post('/verify-email', async (req, res) => {
  const tokenSchema = z.object({ token: z.string() });
  const parsed = tokenSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  try {
    const payload = jwt.verify(parsed.data.token, env.JWT_SECRET) as any;
    await prisma.user.update({ where: { id: payload.sub }, data: { isEmailVerified: true } });
    return res.json({ ok: true });
  } catch {
    return res.status(400).json({ error: 'Invalid token' });
  }
});

export default router;
