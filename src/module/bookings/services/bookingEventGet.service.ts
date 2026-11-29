import { getUserBookings } from '../repositories/bookings.repositories';

const bookingEventGetService = async (userId: number) => {
  const result = await getUserBookings(userId);

  return result;
};

export default bookingEventGetService;
