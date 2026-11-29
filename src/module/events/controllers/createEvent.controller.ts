import { Request, Response } from 'express';
import createEventService from '../services/createEvent.service';
import sendResponse from '../../../utils/sendResponse';

const createEventController = async (req: Request, res: Response) => {
  try {
    console.log(req.user);
    const result = await createEventService(req);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Event created successfully',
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

export default createEventController;
