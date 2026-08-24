import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, trim: true, default: '' },
  password: { type: String, required: true, minlength: 8, select: false },
  role: { type: String, enum: ['student', 'mentor', 'admin'], default: 'student' },
  avatar: { type: String, default: '' }, bio: { type: String, default: '', maxlength: 1000 },
  skills: [{ type: String, trim: true }], education: { type: String, default: '' },
  professionalTitle: { type: String, default: '' }, experience: { type: String, default: '' },
  teachingAreas: [{ type: String }], availability: { type: String, default: '' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

userSchema.pre('save', async function () { if (this.isModified('password')) this.password = await bcrypt.hash(this.password, 12); });
userSchema.methods.comparePassword = function (candidate) { return bcrypt.compare(candidate, this.password); };
userSchema.set('toJSON', { transform: (_doc, value) => { delete value.password; return value; } });
export default mongoose.model('User', userSchema);
