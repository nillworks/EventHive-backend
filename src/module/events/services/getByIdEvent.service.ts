import { getByIdEvent } from '../repositories/event.repositories';

const getByIdEventService = async (id: string) => {
  if (!/^\d+$/.test(id)) {
    throw new Error('Invalid event ID');
  }

  const result = await getByIdEvent(id);

  if (!result) {
    throw new Error('Event not found');
  }

  return result;
};

export default getByIdEventService;
