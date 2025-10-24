import { z } from 'zod';

export const emailSchema = z.string().email();
export const phoneSchema = z.string().min(6);

export const inquirySchema = z.object({
  fullName: z.string().min(2),
  phone: phoneSchema,
  email: emailSchema,
  country: z.string().min(2),
  currency: z.string().min(1),
  budget: z.string().min(1),
  serviceTypes: z.array(z.string()).min(1),
  description: z.string().min(10),
  fileUrl: z.string().url().optional(),
  consent: z.boolean().refine((v) => v === true, 'Consent required')
});

export const signupSchema = z.object({
  name: z.string().min(2),
  email: emailSchema,
  password: z.string().min(8),
  country: z.string().min(2).optional()
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(8)
});

export type InquiryInput = z.infer<typeof inquirySchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
