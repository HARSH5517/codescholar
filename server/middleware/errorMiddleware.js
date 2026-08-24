export const notFound = (req, _res, next) => { const error = new Error(`Route not found: ${req.originalUrl}`); error.status = 404; next(error); };
export const errorHandler = (error, _req, res, _next) => {
  let status = error.status || 500;
  let message = error.message || 'Server error';
  if (error.name === 'CastError') { status = 400; message = 'Invalid resource identifier'; }
  if (error.code === 11000) { status = 409; message = `${Object.keys(error.keyPattern).join(', ')} already exists`; }
  res.status(status).json({ success: false, message, errors: error.errors || [], ...(process.env.NODE_ENV !== 'production' && { stack: error.stack }) });
};
