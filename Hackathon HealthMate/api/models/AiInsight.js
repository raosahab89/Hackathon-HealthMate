import mongoose from 'mongoose';
const AiInsightSchema = new mongoose.Schema({
  report: { type: mongoose.Schema.Types.ObjectId, ref: 'Report' },
  summary_en: String,
  summary_ur: String,
  questions_for_doctor: [String],
  raw_output: mongoose.Schema.Types.Mixed
}, { timestamps: true });

export default mongoose.models.AiInsight || mongoose.model('AiInsight', AiInsightSchema);
