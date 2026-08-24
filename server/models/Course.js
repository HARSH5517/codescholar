import mongoose from 'mongoose';
const syllabusSchema = new mongoose.Schema({ title: { type: String, required: true }, topics: [String] }, { _id: false });
const courseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true }, slug: { type: String, required: true, unique: true, lowercase: true },
  shortDescription: { type: String, required: true, maxlength: 220 }, description: { type: String, required: true },
  category: { type: String, required: true }, technology: { type: String, required: true },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'], default: 'Beginner' },
  duration: { type: String, required: true }, price: { type: Number, default: 0, min: 0 }, thumbnail: { type: String, default: '' },
  syllabus: [syllabusSchema], learningOutcomes: [String], mentor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isPublished: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.model('Course', courseSchema);
