import rateLimt from 'express-rate-limit';

export const vehicleRateLimiter=rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 3, // limit each IP to 100 requests per windowMs
keyGenerator:(req)=> 
     req.ip||req.header['x-forwarded-for']||'unknown',
standardHeaders:true,
legacyHeaders:false,
handler:(req,res)=>{    
    res.status(429).json({error:'Too many requests, please try again later.'});
}

});