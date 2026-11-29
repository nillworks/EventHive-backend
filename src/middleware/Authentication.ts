import type { NextFunction, Request, Response } from 'express';
import jwt, { type JwtPayload } from 'jsonwebtoken';
import config from '../config';
import { IUserRole } from '../types';
import { findUserByEmail } from '../module/auth/repositories/auth.repositories';

const Authentication = (...roles: IUserRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const bearerToken = req.headers.authorization;

      const token = bearerToken
        ? bearerToken.split(' ')[1]
        : req.headers.authentication;

      if (!token) {
        return res.status(401).json({
          success: false,
          message: 'Unauthorized access!!',
        });
      }

      // verify jwt token
      const decoded = jwt.verify(
        token as string,
        config.jwt_secret,
      ) as JwtPayload;

      // user find in the database
      const user = await findUserByEmail(decoded.email);

      if (!user) {
        res.status(404).json({
          success: false,
          message: 'User not found in database!',
        });
      }

      //* RBAC validation
      if (roles.length && !roles.includes(user.role)) {
        res.status(404).json({
          success: false,
          message:
            'Forbidden! You do not have permission to access this resource.!!',
        });
      }
      console.log(user);
      req.user = decoded;

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default Authentication;
