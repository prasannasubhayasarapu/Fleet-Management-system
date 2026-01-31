import {Router} from 'express';
import tripRoutes from './trip.routes.js';
import analyticsRoutes from './analytics.routes.js';
import vehicleRoutes from './vehicle.routes.js';
const router=Router();
router.use('/trips',tripRoutes);
router.use(analyticsRoutes);
router.use('/vehicles',vehicleRoutes);


export default router;