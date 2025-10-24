import { Router } from 'express';
import { prisma } from '../prisma';
import { requireAuth } from '../middleware/auth';
import argon2 from 'argon2';

const router = Router();
router.use(requireAuth);

router.get('/me', async (req, res) => {
  const auth = (req as any).auth as { sub: string };
  const user = await prisma.user.findUnique({ where: { id: auth.sub }, select: { id: true, email: true, name: true, country: true, currency: true, imageUrl: true, role: true, isEmailVerified: true } });
  res.json(user);
});

router.patch('/me', async (req, res) => {
  const auth = (req as any).auth as { sub: string };
  const { name, country, currency, imageUrl } = req.body;
  const user = await prisma.user.update({ where: { id: auth.sub }, data: { name, country, currency, imageUrl } });
  res.json({ ok: true, id: user.id });
});

router.post('/change-password', async (req, res) => {
  const auth = (req as any).auth as { sub: string };
  const { currentPassword, newPassword } = req.body as { currentPassword: string; newPassword: string };
  const user = await prisma.user.findUnique({ where: { id: auth.sub } });
  if (!user) return res.status(404).json({ error: 'Not found' });
  const ok = await argon2.verify(user.passwordHash, currentPassword);
  if (!ok) return res.status(400).json({ error: 'Invalid password' });
  const passwordHash = await argon2.hash(newPassword);
  await prisma.user.update({ where: { id: auth.sub }, data: { passwordHash } });
  res.json({ ok: true });
});

router.delete('/me', async (req, res) => {
  const auth = (req as any).auth as { sub: string };
  await prisma.user.update({ where: { id: auth.sub }, data: { isActive: false } });
  res.json({ ok: true });
});

router.get('/inquiries', async (req, res) => {
  const auth = (req as any).auth as { sub: string };
  const inquiries = await prisma.inquiry.findMany({ where: { userId: auth.sub }, orderBy: { createdAt: 'desc' } });
  res.json(inquiries);
});

export default router;
