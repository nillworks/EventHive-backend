import { Router } from 'express';
import createEventController from '../controllers/createEvent.controller';
import Authentication from '../../../middleware/Authentication';

const router = Router();

router.post('/', Authentication('organizer'), createEventController);

export const eventRoute = router;
