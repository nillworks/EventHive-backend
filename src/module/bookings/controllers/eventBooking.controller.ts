import { Request, Response } from 'express';
import eventBookingService from '../services/eventBooking.service';
import sendResponse from '../../../utils/sendResponse';

const eventBookingController = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new Error('user not found!!');
    }

    const result = await eventBookingService(req.body, req?.user.id);

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: 'Tickets booked successfully',
      data: result,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message:
        error instanceof Error ? error.message : 'failed to Tickets booked!!',
      error: error,
    });
  }
};

export default eventBookingController;
