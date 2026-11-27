import { Router } from 'express';
import signupController from '../controllers/signup.controller';
import validateRequest from '../../../middleware/validateRequest';
import { signupValidationSchema } from '../validation/auth.validation';
import loginController from '../controllers/login.controller';

const router = Router();

router.post(
  '/signup',
  validateRequest(signupValidationSchema),
  signupController,
);

router.post('/login', loginController);

export const authRoute = router;
