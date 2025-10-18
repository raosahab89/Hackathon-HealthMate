import express from 'express';
import Vitals from '../models/Vitals.js';
import auth from '../middleware/auth.js';
const router = express.Router();

// Add vitals
router.post('/', auth, async (req,res)=>{
  const { date, bp_systolic, bp_diastolic, sugar, weight, notes } = req.body;
  const v = await Vitals.create({
    owner: req.userId,
    date: date ? new Date(date) : undefined,
    bp_systolic, bp_diastolic, sugar, weight, notes
  });
  res.json(v);
});

// List user's vitals
router.get('/', auth, async (req,res)=>{
  const items = await Vitals.find({ owner: req.userId }).sort({ date: -1 });
  res.json(items);
});

export default router;
