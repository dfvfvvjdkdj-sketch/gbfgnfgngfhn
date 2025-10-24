import { Router } from 'express';
import multer from 'multer';
import { s3, getPublicUrl } from '../utils/s3';
import { env } from '../env';
import { requireAuth } from '../middleware/auth';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
const router = Router();

router.post('/', requireAuth, upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'File required' });
  if (!env.S3_BUCKET) return res.status(500).json({ error: 'S3 not configured' });
  const key = `uploads/${Date.now()}-${req.file.originalname.replace(/[^a-zA-Z0-9.\-]/g, '_')}`;
  await s3
    .putObject({ Bucket: env.S3_BUCKET, Key: key, Body: req.file.buffer, ContentType: req.file.mimetype, ACL: 'public-read' })
    .promise();
  res.json({ url: getPublicUrl(key), key });
});

export default router;
