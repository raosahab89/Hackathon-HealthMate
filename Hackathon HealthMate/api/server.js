import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import reportsRoutes from './routes/reports.js';
import vitalsRoutes from './routes/vitals.js';
import geminiRoutes from './routes/gemini.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, { })
  .then(()=> console.log('MongoDB connected'))
  .catch(err=> console.error('Mongo connect error', err));

app.use('/api/auth', authRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/vitals', vitalsRoutes);
app.use('/api/gemini', geminiRoutes);

app.get('/', (req,res)=> res.json({ ok: true, message: 'Medical Reports API' }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log('API listening on', PORT));
