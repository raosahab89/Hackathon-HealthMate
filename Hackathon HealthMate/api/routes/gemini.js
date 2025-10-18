import express from 'express';
const router = express.Router();

router.post('/generate', async (req,res)=>{
  const { text } = req.body || {};
  const base = text || '';
  const short = base.slice(0, 300);
  const summary_en = 'Mock summary: ' + short + (base.length > 300 ? '...' : '');
  const summary_ur = 'Mock Urdu summary (translate): ' + short.slice(0,120) + (base.length > 120 ? '...' : '');
  const questions = [
    'What does this abnormality mean?',
    'Do I need follow-up tests?',
    'Should I change medications?'
  ];
  res.json({ summary_en, summary_ur, questions });
});

export default router;
