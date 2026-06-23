import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  url: { type: String },
  company: { type: String, required: true },
  location: { type: String, default: 'Remote' },
  description: { type: String },
  status: { type: String, default: 'Bookmarked' }, // Bookmarked, Applying, Applied, etc.
  maxSalary: { type: Number, default: 0 },
  deadline: { type: String, default: 'N/A' },
  dateApplied: { type: Date },
  excitement: { type: Number, default: 3 }
}, { timestamps: true });

const Job = mongoose.model('Job', jobSchema);
export default Job;