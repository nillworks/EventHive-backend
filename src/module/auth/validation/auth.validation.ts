import { z } from 'zod';

export const signupValidation = z.object({
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email({ message: 'Invalid email address' }),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    role: z.enum(['attendee', 'organizer']).optional().default('attendee'),
  }),
});
