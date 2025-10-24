import { Router } from 'express';
import { prisma } from '../prisma';
import { requireAuth, requireAdmin } from '../middleware/auth';

const router = Router();

router.use(requireAuth, requireAdmin);

// Users
router.get('/users', async (_req, res) => {
  const users = await prisma.user.findMany({ select: { id: true, email: true, name: true, role: true, isActive: true, createdAt: true } });
  res.json(users);
});

router.patch('/users/:id', async (req, res) => {
  const user = await prisma.user.update({ where: { id: req.params.id }, data: req.body });
  res.json(user);
});

router.delete('/users/:id', async (req, res) => {
  await prisma.user.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

// Inquiries
router.get('/inquiries', async (_req, res) => {
  const inquiries = await prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(inquiries);
});

router.patch('/inquiries/:id', async (req, res) => {
  const inquiry = await prisma.inquiry.update({ where: { id: req.params.id }, data: req.body });
  res.json(inquiry);
});

// Comments moderation
router.get('/comments', async (_req, res) => {
  const comments = await prisma.comment.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(comments);
});

router.patch('/comments/:id', async (req, res) => {
  const comment = await prisma.comment.update({ where: { id: req.params.id }, data: req.body });
  res.json(comment);
});

// Projects
router.get('/projects', async (_req, res) => {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(projects);
});

router.post('/projects', async (req, res) => {
  const project = await prisma.project.create({ data: req.body });
  res.json(project);
});

router.patch('/projects/:id', async (req, res) => {
  const project = await prisma.project.update({ where: { id: req.params.id }, data: req.body });
  res.json(project);
});

router.delete('/projects/:id', async (req, res) => {
  await prisma.project.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});

// Site Settings
router.get('/settings', async (_req, res) => {
  const settings = await prisma.siteSettings.findFirst();
  res.json(settings);
});

router.patch('/settings', async (req, res) => {
  const settings = await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: req.body,
    create: req.body
  });
  res.json(settings);
});

// Activity logs
router.get('/logs', async (_req, res) => {
  const logs = await prisma.activityLog.findMany({ orderBy: { createdAt: 'desc' }, take: 200 });
  res.json(logs);
});

export default router;
