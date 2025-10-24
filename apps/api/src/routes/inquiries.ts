import { Router } from 'express';
import { prisma } from '../prisma';
import { z } from 'zod';
import { sendMail } from '../utils/mailer';
import { sendWhatsAppMessage } from '../utils/whatsapp';
import { env } from '../env';

const router = Router();

const inquirySchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().email(),
  country: z.string().min(2),
  currency: z.string().min(1),
  budget: z.string().min(1),
  serviceTypes: z.array(z.string()).min(1),
  description: z.string().min(10),
  fileUrl: z.string().url().optional(),
  consent: z.boolean().refine((v) => v === true)
});

router.post('/', async (req, res) => {
  const parsed = inquirySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  const data = parsed.data;

  const inquiry = await prisma.inquiry.create({
    data: {
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      country: data.country,
      currency: data.currency,
      budget: data.budget,
      serviceTypes: data.serviceTypes.join(','),
      description: data.description,
      fileUrl: data.fileUrl
    }
  });

  const summary = `New Inquiry — CodeX Digital Software Co\nName: ${data.fullName}\nEmail: ${data.email}\nPhone: ${data.phone}\nCountry: ${data.country}\nCurrency: ${data.currency}\nBudget: ${data.budget}\nService: ${data.serviceTypes.join(', ')}\nDescription: ${data.description}`;

  try {
    await sendMail({
      to: env.SMTP_FROM,
      subject: 'New Inquiry — CodeX Digital Software Co',
      html: `<pre>${summary}</pre>`
    });
  } catch (e) {
    // log only
  }

  try {
    await sendWhatsAppMessage(env.WHATSAPP_TO_DEFAULT, summary);
  } catch (e) {
    // log only
  }

  try {
    await sendMail({
      to: data.email,
      subject: 'We received your inquiry — CodeX Digital Software Co',
      html: `<p>Thank you, ${data.fullName}. We received your inquiry. — CodeX Digital Software Co</p>`
    });
  } catch (e) {
    // log only
  }

  return res.json({ id: inquiry.id, status: inquiry.status });
});

export default router;
