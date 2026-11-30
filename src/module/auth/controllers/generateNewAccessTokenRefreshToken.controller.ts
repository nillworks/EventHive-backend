import { Request, Response } from 'express';
import generateNewAccessTokenRefreshTokenService from '../services/generateNewAccessTokenRefreshToken.service';

const generateNewAccessTokenRefreshTokenController = async (
  req: Request,
  res: Response,
) => {
  try {
    const result = await generateNewAccessTokenRefreshTokenService(
      req.cookies.refreshToken as string,
    );
    res.status(200).json({
      success: true,
      message: 'New Access token generate successfully!!',
      newAccessToken: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'New access token not generate',
      error: error,
    });
  }
};

export default generateNewAccessTokenRefreshTokenController;
