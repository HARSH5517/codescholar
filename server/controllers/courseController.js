import slugify from 'slugify';
import Course from '../models/Course.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ApiError, ok, pagination } from '../utils/api.js';

export const listCourses = asyncHandler(async (req, res) => {
  const { page, limit, skip } = pagination(req.query); const filter = {};
  if (!req.user || req.user.role === 'student') filter.isPublished = true;
  if (req.query.search) filter.$or = ['title', 'description', 'technology'].map((field) => ({ [field]: { $regex: req.query.search, $options: 'i' } }));
  ['category', 'technology', 'level'].forEach((key) => { if (req.query[key]) filter[key] = req.query[key]; });
  const [items, total] = await Promise.all([Course.find(filter).populate('mentor', 'fullName avatar professionalTitle bio skills').sort('-createdAt').skip(skip).limit(limit), Course.countDocuments(filter)]);
  ok(res, items, 'Courses loaded', 200, { page, limit, total, pages: Math.ceil(total / limit) });
});
export const getCourse = asyncHandler(async (req, res) => {
  const query = req.params.slug.match(/^[0-9a-fA-F]{24}$/) ? { _id: req.params.slug } : { slug: req.params.slug };
  const course = await Course.findOne(query).populate('mentor', '-password');
  if (!course || (!course.isPublished && (!req.user || req.user.role === 'student'))) throw new ApiError(404, 'Course not found'); ok(res, course);
});
export const createCourse = asyncHandler(async (req, res) => {
  const slug = slugify(req.body.slug || req.body.title, { lower: true, strict: true });
  const course = await Course.create({ ...req.body, slug }); ok(res, course, 'Course created', 201);
});
export const updateCourse = asyncHandler(async (req, res) => {
  if (req.body.title && !req.body.slug) req.body.slug = slugify(req.body.title, { lower: true, strict: true });
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!course) throw new ApiError(404, 'Course not found'); ok(res, course, 'Course updated');
});
export const deleteCourse = asyncHandler(async (req, res) => { const course = await Course.findByIdAndDelete(req.params.id); if (!course) throw new ApiError(404, 'Course not found'); ok(res, null, 'Course deleted'); });
export const listMentors = asyncHandler(async (_req, res) => { const users = await (await import('../models/User.js')).default.find({ role: 'mentor', isActive: true }).select('-password'); ok(res, users); });
