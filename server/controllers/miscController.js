import Contact from '../models/Contact.js';
import Notification from '../models/Notification.js';
import User from '../models/User.js';
import Course from '../models/Course.js';
import Booking from '../models/Booking.js';
import MentorshipRequest from '../models/MentorshipRequest.js';
import DemoRequest from '../models/DemoRequest.js';
import Resource from '../models/Resource.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError, ok, pagination } from '../utils/api.js';

export const createContact = asyncHandler(async (req, res) => ok(res, await Contact.create(req.body), 'Message sent successfully', 201));
export const listContacts = asyncHandler(async (req, res) => { const filter = req.query.status ? { status: req.query.status } : {}; ok(res, await Contact.find(filter).sort('-createdAt')); });
export const updateContact = asyncHandler(async (req, res) => { const item = await Contact.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }); if (!item) throw new ApiError(404, 'Message not found'); ok(res, item, 'Message status updated'); });
export const deleteContact = asyncHandler(async (req, res) => { const item = await Contact.findByIdAndDelete(req.params.id); if (!item) throw new ApiError(404, 'Message not found'); ok(res, null, 'Message deleted'); });

export const notifications = asyncHandler(async (req, res) => { const items = await Notification.find({ user: req.user._id }).sort('-createdAt').limit(50); ok(res, items, 'Notifications loaded', 200, { unread: items.filter((n) => !n.isRead).length }); });
export const readNotification = asyncHandler(async (req, res) => { const item = await Notification.findOneAndUpdate({ _id: req.params.id, user: req.user._id }, { isRead: true }, { new: true }); if (!item) throw new ApiError(404, 'Notification not found'); ok(res, item); });
export const readAll = asyncHandler(async (req, res) => { await Notification.updateMany({ user: req.user._id, isRead: false }, { isRead: true }); ok(res, null, 'All notifications marked as read'); });

export const listUsers = asyncHandler(async (req, res) => { const { page, limit, skip } = pagination(req.query); const filter = {}; if (req.query.role) filter.role = req.query.role; if (req.query.search) filter.$or = [{ fullName: { $regex: req.query.search, $options: 'i' } }, { email: { $regex: req.query.search, $options: 'i' } }]; const [items, total] = await Promise.all([User.find(filter).sort('-createdAt').skip(skip).limit(limit), User.countDocuments(filter)]); ok(res, items, 'Users loaded', 200, { page, limit, total }); });
export const getUser = asyncHandler(async (req, res) => { const item = await User.findById(req.params.id); if (!item) throw new ApiError(404, 'User not found'); ok(res, item); });
export const updateUser = asyncHandler(async (req, res) => { const allowed = ['fullName', 'phone', 'role', 'bio', 'skills', 'education', 'avatar', 'professionalTitle', 'experience', 'teachingAreas', 'availability']; const patch = {}; allowed.forEach((key) => { if (req.body[key] !== undefined) patch[key] = req.body[key]; }); const item = await User.findByIdAndUpdate(req.params.id, patch, { new: true, runValidators: true }); if (!item) throw new ApiError(404, 'User not found'); ok(res, item, 'User updated'); });
export const updateUserStatus = asyncHandler(async (req, res) => { if (req.params.id === String(req.user._id)) throw new ApiError(400, 'You cannot deactivate your own account'); const item = await User.findByIdAndUpdate(req.params.id, { isActive: Boolean(req.body.isActive) }, { new: true }); if (!item) throw new ApiError(404, 'User not found'); ok(res, item, 'Account status updated'); });
export const stats = asyncHandler(async (_req, res) => { const now = new Date(); const [students, courses, pendingBookings, activeMentorships, upcomingSessions, resources, recentBookings, recentStudents, demos, mentorships] = await Promise.all([User.countDocuments({ role: 'student' }), Course.countDocuments(), Booking.countDocuments({ status: 'pending' }), MentorshipRequest.countDocuments({ status: 'active' }), Booking.countDocuments({ status: 'confirmed', confirmedDate: { $gte: now } }), Resource.countDocuments({ isPublished: true }), Booking.find().populate('student course', 'fullName title').sort('-createdAt').limit(5), User.find({ role: 'student' }).sort('-createdAt').limit(5), DemoRequest.find({ status: 'pending' }).populate('course', 'title').sort('-createdAt').limit(5), MentorshipRequest.find({ status: 'pending' }).populate('student', 'fullName').sort('-createdAt').limit(5)]); ok(res, { counts: { students, courses, pendingBookings, activeMentorships, upcomingSessions, resources }, recentBookings, recentStudents, pendingDemos: demos, pendingMentorships: mentorships }); });
