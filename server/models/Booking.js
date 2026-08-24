import mongoose from 'mongoose';
const bookingSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  mentor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, sessionType: { type: String, enum: ['one_to_one', 'counselling'], default: 'one_to_one' },
  preferredDate: { type: Date, required: true }, preferredTime: { type: String, required: true }, duration: { type: Number, enum: [30, 45, 60, 90, 120], default: 60 },
  message: { type: String, default: '', maxlength: 1000 }, status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled', 'rejected', 'reschedule_requested'], default: 'pending' },
  confirmedDate: Date, confirmedTime: String, meetingLink: String, adminNote: { type: String, select: false }, publicNote: String,
  paymentStatus: { type: String, enum: ['not_required', 'pending', 'paid'], default: 'not_required' }
}, { timestamps: true });
export default mongoose.model('Booking', bookingSchema);
