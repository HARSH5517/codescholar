import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { ApiError } from '../utils/api.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const protect = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) throw new ApiError(401, 'Authentication required');
  try {
    const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user || !req.user.isActive) throw new Error('Inactive account');
    next();
  } catch { throw new ApiError(401, 'Invalid or expired authentication token'); }
});

export const authorize = (...roles) => (req, _res, next) => {
  if (!roles.includes(req.user.role)) return next(new ApiError(403, 'You are not authorized to perform this action'));
  next();
};

export const optionalAuth = asyncHandler(async (req, _res, next) => {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return next();
  try { const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET); req.user = await User.findById(decoded.id).select('-password'); } catch { req.user = null; }
  next();
});
