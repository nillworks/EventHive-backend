import { Router } from 'express';
import createEventController from '../controllers/createEvent.controller';
import Authentication from '../../../middleware/Authentication';
import getAllEventController from '../controllers/getAllEvent.controller';
import getByIdEventController from '../controllers/getByIdEvent.controller';
import updateEventController from '../controllers/updateEvent.controller';
import deleteEventController from '../controllers/DeleteEvent.controller';

const router = Router();

router.get('/', getAllEventController);
router.get('/:id', getByIdEventController);
router.patch('/:id', Authentication('organizer'), updateEventController);
router.delete('/:id', Authentication('organizer'), deleteEventController);
router.post('/', Authentication('organizer'), createEventController);

export const eventRoute = router;
