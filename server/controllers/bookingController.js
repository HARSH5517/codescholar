import Booking from '../models/Booking.js';
import Course from '../models/Course.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError, ok, pagination } from '../utils/api.js';
import { notify } from '../utils/notification.js';
const populate = [{ path: 'student', select: 'fullName email phone' }, { path: 'course', select: 'title slug technology' }, { path: 'mentor', select: 'fullName email avatar' }];

export const createBooking = asyncHandler(async (req, res) => {
  const course = await Course.findById(req.body.course); if (!course?.isPublished) throw new ApiError(404, 'Course not found');
  const item = await Booking.create({ ...req.body, student: req.user._id, mentor: course.mentor });
  await notify(req.user._id, 'Booking submitted', `Your booking for ${course.title} is pending review.`, 'booking', '/dashboard/bookings');
  ok(res, await item.populate(populate), 'Booking request submitted', 201);
});
export const myBookings = asyncHandler(async (req, res) => ok(res, await Booking.find({ student: req.user._id }).populate(populate).sort('-createdAt')));
export const getBooking = asyncHandler(async (req, res) => { const item = await Booking.findById(req.params.id).populate(populate); if (!item) throw new ApiError(404, 'Booking not found'); if (req.user.role === 'student' && String(item.student._id) !== String(req.user._id)) throw new ApiError(403, 'Access denied'); if (req.user.role === 'mentor' && String(item.mentor?._id) !== String(req.user._id)) throw new ApiError(403, 'Access denied'); ok(res, item); });
export const cancelBooking = asyncHandler(async (req, res) => { const item = await Booking.findOne({ _id: req.params.id, student: req.user._id }); if (!item) throw new ApiError(404, 'Booking not found'); if (!['pending', 'reschedule_requested'].includes(item.status)) throw new ApiError(400, 'This booking can no longer be cancelled'); item.status = 'cancelled'; await item.save(); ok(res, item, 'Booking cancelled'); });
export const listBookings = asyncHandler(async (req, res) => { const { page, limit, skip } = pagination(req.query); const filter = req.user.role === 'mentor' ? { mentor: req.user._id } : {}; if (req.query.status) filter.status = req.query.status; const [items, total] = await Promise.all([Booking.find(filter).select('+adminNote').populate(populate).sort('-createdAt').skip(skip).limit(limit), Booking.countDocuments(filter)]); ok(res, items, 'Bookings loaded', 200, { page, limit, total }); });
export const updateBookingStatus = asyncHandler(async (req, res) => {
  const filter = { _id: req.params.id, ...(req.user.role === 'mentor' ? { mentor: req.user._id } : {}) };
  const item = await Booking.findOne(filter).select('+adminNote'); if (!item) throw new ApiError(404, 'Booking not found');
  ['status', 'confirmedDate', 'confirmedTime', 'meetingLink', 'adminNote', 'publicNote'].forEach((key) => { if (req.body[key] !== undefined) item[key] = req.body[key]; }); await item.save();
  await notify(item.student, `Booking ${item.status.replace('_', ' ')}`, `Your session booking is now ${item.status.replace('_', ' ')}.`, 'booking', '/dashboard/bookings'); ok(res, await item.populate(populate), 'Booking updated');
});
