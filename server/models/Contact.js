import mongoose from 'mongoose';
const schema = new mongoose.Schema({ name: { type: String, required: true }, email: { type: String, required: true, lowercase: true }, phone: String, subject: { type: String, required: true }, message: { type: String, required: true }, status: { type: String, enum: ['new', 'read', 'replied', 'closed'], default: 'new' } }, { timestamps: true });
export default mongoose.model('Contact', schema);
