import { Router } from 'express';
import signupController from '../controllers/signup.controller';
import validateRequest from '../../../middleware/validateRequest';
import { signupValidation } from '../validation/auth.validation';
import loginController from '../controllers/login.controller';
import generateNewAccessTokenRefreshTokenController from '../controllers/generateNewAccessTokenRefreshToken.controller';

const router = Router();

router.post('/signup', validateRequest(signupValidation), signupController);
router.post('/login', loginController);
router.post('/refresh-token', generateNewAccessTokenRefreshTokenController);

export const authRoute = router;
