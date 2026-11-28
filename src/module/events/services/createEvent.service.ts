import { createEvent } from '../repositories/event.repositories';
import { IEvent } from '../types/event.types';

const createEventService = async (eventPayload: IEvent) => {
  const result = await createEvent(eventPayload);

  return result;
};

export default createEventService;
