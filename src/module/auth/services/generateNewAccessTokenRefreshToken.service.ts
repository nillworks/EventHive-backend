import { JwtPayload } from 'jsonwebtoken';
import jwt from 'jsonwebtoken';
import config from '../../../config';
import { pool } from '../../../database';

const generateNewAccessTokenRefreshTokenService = async (
  refreshToken: string,
) => {
  const token = refreshToken;

  if (!token) {
    throw new Error('Unauthorized refresh token access!!');
  }

  // verify jwt token
  const decoded = jwt.verify(
    token as string,
    config.refresh_secret as string,
  ) as JwtPayload;

  // user find in the database
  const user = await pool.query(
    `
      SELECT * FROM users WHERE email=$1
    `,
    [decoded.email],
  );

  if (user.rowCount === 0) {
    throw new Error('User not found in database!');
  }

  const jwtPayload = {
    id: user.rows[0].id,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };

  const accessToken = jwt.sign(jwtPayload, config.jwt_secret as string, {
    expiresIn: '15m',
  });

  return accessToken;
};

export default generateNewAccessTokenRefreshTokenService;
