import { z } from 'zod';

export const createEventValidation = z.object({
  title: z
    .string()
    .min(5, { message: 'Title must be at least 5 characters long' })
    .max(100, { message: 'Title cannot be greater than 100 characters' }),

  description: z
    .string()
    .min(10, { message: 'Description must be at least 10 characters long' })
    .max(250, { message: 'Description cannot be greater than 250 characters' })
    .optional(),

  category: z.string().optional(),

  date: z.string().datetime({ message: 'Invalid ISO date format' }),

  location: z
    .string()
    .min(3, { message: 'Location must be at least 3 characters long' }),

  total_seats: z
    .number({ message: 'Total seats must be number' })
    .int({ message: 'Total seats must be a whole number' })
    .positive({ message: 'Total seats must be greater than 0' }),

  price: z.number().nonnegative({ message: 'Price cannot be negative' }),
});
