import { NextFunction, Request, Response } from 'express';
import sendResponse from '../../../utils/sendResponse';
import deleteEventService from '../services/deleteEvent.service';

const deleteEventController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.user) {
      throw new Error('user not found!!');
    }

    const result = await deleteEventService(
      req.params.id as string,
      req.user.id as number,
    );

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Event deleted successfully',
      data: result && null,
    });
  } catch (error) {
    next(error);
    // sendResponse(res, {
    //   statusCode: 400,
    //   success: false,
    //   message:
    //     error instanceof Error ? error.message : 'failed to get all events!!',
    //   error: error,
    // });
  }
};

export default deleteEventController;
