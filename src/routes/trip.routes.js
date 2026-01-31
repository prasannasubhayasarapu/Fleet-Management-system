import {Router} from 'express';
import { endTripController } from '../controllers/trip.controller.js';

const router=Router();

router.patch('/end/:tripId',endTripController);
export default router;