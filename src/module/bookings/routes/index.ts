import { Router } from 'express';
import Authentication from '../../../middleware/Authentication';
import eventBookingController from '../controllers/eventBooking.controller';
import validateRequest from '../../../middleware/validateRequest';
import { ticketsBookingValidation } from '../validation/bookings.validation';
import bookingEventGetController from '../controllers/bookingEventGet.controller';
import bookingCancelController from '../controllers/bookingCancel.controller';

const router = Router();

router.get(
  '/',
  Authentication('attendee', 'organizer'),
  bookingEventGetController,
);

router.patch(
  '/:id/cancel',
  Authentication('attendee', 'organizer'),
  bookingCancelController,
);

router.post(
  '/',
  Authentication('attendee', 'organizer'),
  validateRequest(ticketsBookingValidation),
  eventBookingController,
);

export const bookingsRoute = router;
