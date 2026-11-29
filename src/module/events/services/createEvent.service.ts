import { Request } from 'express';
import { createEvent } from '../repositories/event.repositories';

const createEventService = async (req: Request) => {
  if (!req.user) {
    throw new Error('Authenticated user is required');
  }

  const result = await createEvent(req.body, req.user.id);

  return result;
};

export default createEventService;
