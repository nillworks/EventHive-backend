import { Router } from 'express';
import signupController from '../controllers/signup.controller';
import validateRequest from '../../../middleware/validateRequest';
import { signupValidationSchema } from '../validation/auth.validation';

const router = Router();

router.post(
  '/signup',
  validateRequest(signupValidationSchema),
  signupController,
);

export const authRoute = router;
