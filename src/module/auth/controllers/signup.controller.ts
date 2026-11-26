import { Request, Response } from 'express';
import sendResponse from '../../../utils/sendResponse';
import signupService from '../services/signup.service';

const signupController = async (req: Request, res: Response) => {
  try {
    const result = await signupService(req.body);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: 'User registered successfully.',
      data: result,
    });
  } catch (error) {
    console.log(error);
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message:
        error instanceof Error ? error.message : 'failed to user registered!!',
      error: error,
    });
  }
};

export default signupController;
