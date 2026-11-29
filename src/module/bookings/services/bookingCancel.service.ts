import throwErrorResponse from '../../../utils/throwErrorResponse';
import { bookingCancel } from '../repositories/bookings.repositories';

const bookingCancelService = async (bookingId: string, userId: number) => {
  if (!userId) {
    throwErrorResponse(404, 'User not found!!');
  }

  const result = await bookingCancel(userId, Number(bookingId));

  return result;
};

export default bookingCancelService;
