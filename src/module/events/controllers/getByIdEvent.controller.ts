import { Request, Response } from 'express';
import getByIdEventService from '../services/getByIdEvent.service';
import sendResponse from '../../../utils/sendResponse';

const getByIdEventController = async (req: Request, res: Response) => {
  try {
    const result = await getByIdEventService(req.params.id as string);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Event retrieved successfully',
      data: result,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message:
        error instanceof Error ? error.message : 'failed to Event get by id!!',
      error: error,
    });
  }
};

export default getByIdEventController;
