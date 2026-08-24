import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError, ok } from '../utils/api.js';

const tokenFor = (user) => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
const authPayload = (user) => ({ token: tokenFor(user), user: user.toJSON() });

export const register = asyncHandler(async (req, res) => {
  const { fullName, email, phone, password } = req.body;
  if (await User.exists({ email: email.toLowerCase() })) throw new ApiError(409, 'An account with this email already exists');
  const user = await User.create({ fullName, email, phone, password, role: 'student' });
  ok(res, authPayload(user), 'Account created successfully', 201);
});
export const login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');
  if (!user || !user.isActive || !(await user.comparePassword(req.body.password))) throw new ApiError(401, 'Invalid email or password');
  ok(res, authPayload(user), 'Login successful');
});
export const me = asyncHandler(async (req, res) => ok(res, req.user));
export const updateProfile = asyncHandler(async (req, res) => {
  const allowed = ['fullName', 'phone', 'bio', 'education', 'skills', 'avatar'];
  allowed.forEach((key) => { if (req.body[key] !== undefined) req.user[key] = req.body[key]; });
  await req.user.save(); ok(res, req.user, 'Profile updated');
});
export const changePassword = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('+password');
  if (!(await user.comparePassword(req.body.currentPassword))) throw new ApiError(400, 'Current password is incorrect');
  user.password = req.body.newPassword; await user.save(); ok(res, null, 'Password changed successfully');
});
