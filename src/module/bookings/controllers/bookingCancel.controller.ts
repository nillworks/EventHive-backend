import { NextFunction, Request, Response } from 'express';
import bookingCancelService from '../services/bookingCancel.service';
import sendResponse from '../../../utils/sendResponse';

const bookingCancelController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new Error('user not found!!');
    }

    const result = await bookingCancelService(
      req.params.id as string,
      req?.user.id,
    );

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Booking cancelled successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export default bookingCancelController;
