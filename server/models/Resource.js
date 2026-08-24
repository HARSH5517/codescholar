import mongoose from 'mongoose';
const schema = new mongoose.Schema({ title: { type: String, required: true }, description: String, category: String, course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course' }, type: { type: String, enum: ['pdf', 'note', 'code', 'video', 'link', 'assignment', 'other'], default: 'link' }, fileUrl: String, externalUrl: String, uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, isPublished: { type: Boolean, default: false } }, { timestamps: true });
export default mongoose.model('Resource', schema);
