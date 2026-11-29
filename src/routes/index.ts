import { Router } from 'express';
import { authRoute } from '../module/auth/routes';
import { eventRoute } from '../module/events/routes';
import { bookingsRoute } from '../module/bookings/routes';

const router = Router();

router.use('/api/v1/auth', authRoute);
router.use('/api/v1/events', eventRoute);
router.use('/api/v1/bookings', bookingsRoute);

export const rootRoute = router;
