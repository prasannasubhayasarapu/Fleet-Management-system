import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import router from './routes/index.js';
import { notFoundHandler } from './middleware/notFoundHandler.js';
import { vehicleRateLimiter } from './middleware/rateLimiter.js';
import { loggerMiddleware } from './middleware/logger.js';
dotenv.config();

const app=express();
app.use(cors());
app.use(loggerMiddleware)

app.use('/',router)

app.use(notFoundHandler)

app.use((err,req,res,next)=>{
    console.error(err.stack);
    res.status(500).json({error:'Internal Server Error'});
})
export default app;