import { Request, Response } from 'express';
import bookingEventGetService from '../services/bookingEventGet.service';
import sendResponse from '../../../utils/sendResponse';

const bookingEventGetController = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new Error('user not found!!');
    }

    const result = await bookingEventGetService(req?.user.id);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Bookings retrieved successfully',
      data: result,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message:
        error instanceof Error ? error.message : 'failed to get Bookings!!',
      error: error,
    });
  }
};

export default bookingEventGetController;
