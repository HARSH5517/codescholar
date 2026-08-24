import mongoose from 'mongoose';
const schema = new mongoose.Schema({ student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true }, mentor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, completedTopics: [String], totalTopics: { type: Number, default: 0 }, completionPercentage: { type: Number, default: 0, min: 0, max: 100 }, mentorFeedback: String, lastUpdated: { type: Date, default: Date.now } }, { timestamps: true });
schema.index({ student: 1, course: 1 }, { unique: true });
schema.pre('save', function () { if (this.totalTopics > 0) this.completionPercentage = Math.min(100, Math.round((this.completedTopics.length / this.totalTopics) * 100)); this.lastUpdated = new Date(); });
export default mongoose.model('Progress', schema);
