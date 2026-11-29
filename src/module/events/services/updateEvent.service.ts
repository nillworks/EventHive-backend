import { updateEvent } from '../repositories/event.repositories';

const updateEventService = async (
  updateEventPayload: any,
  id: string,
  userId: number,
) => {
  const result = await updateEvent(updateEventPayload, Number(id), userId);
  return result;
};

export default updateEventService;
