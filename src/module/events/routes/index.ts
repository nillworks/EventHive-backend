import { Router } from 'express';
import createEventController from '../controllers/createEvent.controller';
import Authentication from '../../../middleware/Authentication';
import getAllEventController from '../controllers/getAllEvent.controller';

const router = Router();

router.get('/', getAllEventController);

router.post('/', Authentication('organizer'), createEventController);

export const eventRoute = router;
