import { Router } from 'express';
import { authRoute } from '../module/auth/routes';
import { eventRoute } from '../module/events/routes';

const router = Router();

router.use('/api/v1/auth', authRoute);
router.use('/api/v1/events', eventRoute);

export const rootRoute = router;
