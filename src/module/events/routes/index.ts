import { Router } from 'express';
import createEventController from '../controllers/createEvent.controller';
import Authentication from '../../../middleware/Authentication';
import getAllEventController from '../controllers/getAllEvent.controller';
import getByIdEventController from '../controllers/getByIdEvent.controller';
import updateEventController from '../controllers/updateEvent.controller';

const router = Router();

router.get('/', getAllEventController);
router.get('/:id', getByIdEventController);
router.patch('/:id', updateEventController, Authentication('organizer'));
router.post('/', Authentication('organizer'), createEventController);

export const eventRoute = router;
