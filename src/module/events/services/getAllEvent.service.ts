import { Request } from 'express';
import { getAllEvents } from '../repositories/event.repositories';

const getAllEventService = async (req: Request) => {
  const result = await getAllEvents(req.query.search as string);
  return result;
};

export default getAllEventService;
