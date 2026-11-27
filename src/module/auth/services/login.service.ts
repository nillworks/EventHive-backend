import config from '../../../config';
import { findUserByEmail } from '../repositories/auth.repositories';
import { loginUserPayload } from '../types/auth.types';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const loginService = async (loginUserPayload: loginUserPayload) => {
  const user = await findUserByEmail(loginUserPayload.email);

  console.log(user);

  // if not user existing
  if (!user) {
    throw new Error('User does not exist in the database');
  }

  const mathPassword = await bcrypt.compare(
    loginUserPayload.password,
    user.password,
  );

  if (!mathPassword) {
    throw new Error('Invalid password credentials!!');
  }

  const jwtPayload = {
    id: user.id,
    email: user.email,
    role: user.role,
  };

  const accessToken = jwt.sign(jwtPayload, config.jwt_secret as string, {
    expiresIn: '15m',
  });

  const refreshToken = jwt.sign(jwtPayload, config.refresh_secret as string, {
    expiresIn: config.jwt_expires_in as jwt.SignOptions['expiresIn'],
  });

  delete user.password;

  return { accessToken, refreshToken, user: user };
};

export default loginService;
