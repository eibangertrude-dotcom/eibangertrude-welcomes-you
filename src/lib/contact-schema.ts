import { z } from 'zod';
export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.').max(100),
  email: z.email('Please enter a valid email address.').max(254),
  subject: z.string().trim().min(3, 'Please enter a subject.').max(200),
  message: z.string().trim().min(10, 'Please write a message of at least 10 characters.').max(5000),
  website: z.string().max(0),
});