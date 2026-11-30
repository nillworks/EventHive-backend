import { Request, Response } from 'express';
import loginService from '../services/login.service';
import sendResponse from '../../../utils/sendResponse';

const loginController = async (req: Request, res: Response) => {
  try {
    const result = await loginService(req.body);
    const { refreshToken } = result;

    res.cookie('refreshToken', refreshToken, {
      secure: false,
      httpOnly: true,
      sameSite: 'lax',
      // maxAge,
      path: '/',
      domain: 'localhost',
    });

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'user login successfully',
      data: result,
    });

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: error instanceof Error ? error.message : 'failed to login!!',
      error: error,
    });
  }
};

export default loginController;
