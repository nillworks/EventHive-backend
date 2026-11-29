import { Request } from 'express';
import { ITicketsBooing } from '../types/booking.types';
import throwErrorResponse from '../../../utils/throwErrorResponse';
import { ticketsBooking } from '../repositories/bookings.repositories';

const eventBookingService = async (
  eventBookingPayload: ITicketsBooing,
  userId: string,
) => {
  if (!eventBookingPayload.event_id) {
    throw throwErrorResponse(404, 'Event id not found!!');
  }

  if (!userId) {
    throw throwErrorResponse(403, 'organizers cannot book their own events');
  }

  const ticketsBookingPayload = {
    ...eventBookingPayload,
    attendee_id: userId,
  };

  const result = await ticketsBooking(ticketsBookingPayload);

  return result;
};

export default eventBookingService;
