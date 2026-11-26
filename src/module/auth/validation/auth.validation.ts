import { z } from 'zod';

export const signupValidationSchema = z.object({
  body: z.object({
    name: z
      .string({
        error: issue =>
          issue.input === undefined
            ? 'Name is required'
            : 'Name must be a string',
      })
      .min(2, 'Name must be at least 2 characters'),
    email: z
      .string({
        error: issue =>
          issue.input === undefined
            ? 'Email is required'
            : 'Email must be a string',
      })
      .email('Invalid email format'),
    password: z
      .string({
        error: issue =>
          issue.input === undefined
            ? 'Password is required'
            : 'Password must be a string',
      })
      .min(6, 'Password must be at least 6 characters'),
    role: z.enum(['attendee', 'organizer']).optional().default('attendee'),
  }),
});
