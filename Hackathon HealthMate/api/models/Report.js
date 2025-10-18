import mongoose from 'mongoose';
const ReportSchema = new mongoose.Schema({
  title: String,
  description: String,
  fileUrl: String,
  filePublicId: String,
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  aiSummaryId: { type: mongoose.Schema.Types.ObjectId, ref: 'AiInsight' }
}, { timestamps: true });

export default mongoose.models.Report || mongoose.model('Report', ReportSchema);
