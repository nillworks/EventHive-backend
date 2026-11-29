import { Router } from 'express';
import createEventController from '../controllers/createEvent.controller';
import Authentication from '../../../middleware/Authentication';
import getAllEventController from '../controllers/getAllEvent.controller';
import getByIdEventController from '../controllers/getByIdEvent.controller';

const router = Router();

router.get('/', getAllEventController);
router.get('/:id', getByIdEventController);
router.post('/', Authentication('organizer'), createEventController);

export const eventRoute = router;
