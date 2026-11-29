import { Router } from 'express';
import Authentication from '../../../middleware/Authentication';
import eventBookingController from '../controllers/eventBooking.controller';
import validateRequest from '../../../middleware/validateRequest';
import { ticketsBookingValidation } from '../validation/bookings.validation';
import bookingEventGetController from '../controllers/bookingEventGet.controller';

const router = Router();

router.get(
  '/',
  Authentication('attendee', 'organizer'),
  bookingEventGetController,
);
router.post(
  '/',
  Authentication('attendee', 'organizer'),
  validateRequest(ticketsBookingValidation),
  eventBookingController,
);

export const bookingsRoute = router;
