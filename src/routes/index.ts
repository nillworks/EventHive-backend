import { Router } from 'express';
import { authRoute } from '../module/auth/routes';

const router = Router();
router.use('/api/v1/auth', authRoute);

export const rootRoute = router;
