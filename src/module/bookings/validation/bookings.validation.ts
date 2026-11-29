import { z } from 'zod';

export const ticketsBookingValidation = z.object({
  event_id: z.number().int().positive(),
  tickets_booked: z.number().int().min(1, 'Must book at least 1 ticket'),
});
