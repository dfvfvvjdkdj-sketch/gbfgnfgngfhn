import { Router } from 'express';
import { prisma } from '../prisma';

const router = Router();

router.get('/projects', async (_req, res) => {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(projects);
});

router.get('/comments', async (_req, res) => {
  const comments = await prisma.comment.findMany({ where: { isApproved: true }, orderBy: { createdAt: 'desc' } });
  res.json(comments);
});

router.get('/settings', async (_req, res) => {
  const settings = await prisma.siteSettings.findFirst();
  res.json(settings);
});

export default router;
