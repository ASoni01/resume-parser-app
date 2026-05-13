import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import resumeRoutes from './routes/resumeRoutes.js';
dotenv.config();

const app= express();
app.use(cors());
app.use(express.json());

app.use('/api/resume', resumeRoutes);

app.get('/',(req,resp)=>{
    resp.send('Hello')
})


app.listen(5001)