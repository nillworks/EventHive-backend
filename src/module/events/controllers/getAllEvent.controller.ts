import { Request, Response } from 'express';
import sendResponse from '../../../utils/sendResponse';
import getAllEventService from '../services/getAllEvent.service';

const getAllEventController = async (req: Request, res: Response) => {
  try {
    const result = await getAllEventService(req);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Events retrieved successfully',
      data: result,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message:
        error instanceof Error ? error.message : 'failed to get all events!!',
      error: error,
    });
  }
};

export default getAllEventController;
