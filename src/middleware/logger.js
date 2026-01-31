import fs from 'fs';

export const loggerMiddleware = async (req, res, next) => {
    const timestamp = new Date().toISOString();
    const method=req.method;
    const url=req.originalUrl;
   const ip=req.ip||req.header['x-forwarded-for']||'unknown';
   const logEntry=`[${timestamp}] ${method} ${url} - ${ip}\n`;
   try{
    await fs.appendFile('logs.txt',logEntry)
   }catch(err){
    console.warn('Error writing to log file',err.message);
   }
    next();
};