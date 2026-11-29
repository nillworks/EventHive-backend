import type { JwtPayload } from 'jsonwebtoken';
import { UserModel } from '../user/user.model';

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
