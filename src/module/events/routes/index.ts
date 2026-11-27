import { Router } from 'express';
import createEventController from '../controllers/createEvent.controller';

const router = Router();

router.post('/', createEventController);

export const eventRoute = router;
