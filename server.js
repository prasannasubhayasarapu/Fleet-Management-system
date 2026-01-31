import app from './src/app.js';
import dotenv from 'dotenv';
dotenv.config();
const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    console.log('Logs written to ./logs.txt');
    console.log(`supabase connected to :${process.env.SUPABASE_URL}`);
    
    
});