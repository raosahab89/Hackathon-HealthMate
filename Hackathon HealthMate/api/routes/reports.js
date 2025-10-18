import express from 'express';
import multer from 'multer';
import streamifier from 'streamifier';
import { v2 as cloudinary } from 'cloudinary';
import Report from '../models/Report.js';
import AiInsight from '../models/AiInsight.js';
import auth from '../middleware/auth.js';

const router = express.Router();
const upload = multer();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || '',
  api_key: process.env.CLOUDINARY_API_KEY || '',
  api_secret: process.env.CLOUDINARY_API_SECRET || ''
});

// Upload a report
router.post('/', auth, upload.single('file'), async (req,res)=>{
  try {
    const { title, description } = req.body;
    let fileUrl = '', publicId = '';
    if (req.file && req.file.buffer) {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'medical_reports' },
        async (error, result) => {
          if (error) {
            console.error(error);
            return res.status(500).json({ error });
          }
          fileUrl = result.secure_url;
          publicId = result.public_id;
          const report = await Report.create({
            title, description, fileUrl, filePublicId: publicId, owner: req.userId
          });
          res.json(report);
        }
      );
      streamifier.createReadStream(req.file.buffer).pipe(stream);
    } else {
      const report = await Report.create({ title, description, owner: req.userId });
      res.json(report);
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user's reports
router.get('/', auth, async (req,res)=>{
  const reports = await Report.find({ owner: req.userId }).sort({ createdAt: -1 }).populate('aiSummaryId');
  res.json(reports);
});

// Get single report with AI insight
router.get('/:id', auth, async (req,res)=>{
  const report = await Report.findById(req.params.id).populate('aiSummaryId');
  if (!report) return res.status(404).json({ error: 'Not found' });
  res.json(report);
});

// Request AI summary (calls gemini route)
router.post('/:id/summary', auth, async (req,res)=>{
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ error: 'Not found' });

    // Build prompt: include description and fileUrl
    const textInput = `Summarize this medical report in simple English and provide a short Urdu translation and 3 questions the patient should ask their doctor.\n\nDescription: ${report.description || ''}\nFile: ${report.fileUrl || ''}`;

    // Call internal gemini route
    const fetch = await import('node-fetch');
    const response = await fetch.default(`http://localhost:${process.env.PORT||4000}/api/gemini/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: textInput })
    });
    const data = await response.json();

    // Save AiInsight
    const insight = await AiInsight.create({
      report: report._id,
      summary_en: data.summary_en || data.summary || (data.output || '').toString().slice(0,1000),
      summary_ur: data.summary_ur || data.summary_ur || ('[Urdu translation not available in mock]'),
      questions_for_doctor: data.questions || []
    });
    report.aiSummaryId = insight._id;
    await report.save();
    const populated = await Report.findById(report._id).populate('aiSummaryId');
    res.json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
