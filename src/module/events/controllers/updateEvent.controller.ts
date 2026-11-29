import { Request, Response } from 'express';
import updateEventService from '../services/updateEvent.service';
import sendResponse from '../../../utils/sendResponse';

const updateEventController = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      throw new Error('user not found!');
    }
    const result = await updateEventService(
      req.body,
      req.params.id as string,
      req.user.id,
    );

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: 'Event updated successfully',
      data: result,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message:
        error instanceof Error ? error.message : 'failed to event update!!',
      error: error,
    });
  }
};

export default updateEventController;
