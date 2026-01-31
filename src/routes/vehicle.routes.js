import {Router } from 'express';
import { vehicleRateLimiter } from '../middleware/rateLimiter';
import { data } from 'autoprefixer';

const router=Router();

router.post('/vehicles',vehicleRateLimiter,(req,res)=>{
    res.status(201).json({message:'Vehicle added successfully',data:req.body});
});
export default router;