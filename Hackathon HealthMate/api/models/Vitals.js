import mongoose from 'mongoose';
const VitalsSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  date: { type: Date, default: Date.now },
  bp_systolic: Number,
  bp_diastolic: Number,
  sugar: Number,
  weight: Number,
  notes: String
}, { timestamps: true });

export default mongoose.models.Vitals || mongoose.model('Vitals', VitalsSchema);
