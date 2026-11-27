import { z } from 'zod';
import type { Dict } from '../i18n/translations';

export function createEnquirySchema(copy: Pick<Dict['contact'], 'errors'>) {
  const { errors } = copy;
  return z.object({
    fullName: z.string().trim().min(2, errors.fullName).max(160, errors.tooLong),
    businessName: z.string().trim().min(2, errors.businessName).max(200, errors.tooLong),
    email: z.string().trim().email(errors.email).max(254, errors.tooLong),
    website: z.string().trim().max(500, errors.tooLong)
      .refine(value => value === '' || /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i.test(value), errors.website),
    industry: z.string().min(1, errors.industry),
    challenges: z.string().trim().min(10, errors.challenges).max(5000, errors.tooLong),
    goals: z.string().trim().min(10, errors.goals).max(5000, errors.tooLong),
    companyUrl: z.string().max(0, errors.tooLong),
  });
}

export type EnquiryValues = z.infer<ReturnType<typeof createEnquirySchema>>;
