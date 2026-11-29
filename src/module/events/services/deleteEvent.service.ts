import { deleteEvent } from '../repositories/event.repositories';

const deleteEventService = async (
  deleteEventId: string,
  organizerId: number,
) => {
  if (!deleteEventId) {
    throw new Error('Event ID is required.');
  }

  const result = await deleteEvent(Number(deleteEventId), organizerId);

  return result;
};

export default deleteEventService;
