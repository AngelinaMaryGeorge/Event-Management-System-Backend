// src/middleware/errorMiddleware.js
const logger = require('../utils/logger');

const errorHandler = (err, req, res, next) => {
  // 1. Log using the professional logger (removes manual console.errors)
  logger.error(err.message, err.stack);

  // 2. Determine status code (Defaults to 500 if not previously set)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);

  // 3. Send response
  res.json({
    message: err.message || 'An unexpected error occurred.',
    // Only send stack trace if NOT in production
    stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
  });
};

const notFound = (req, res, next) => {
  const error = new Error(`Not Found - The route ${req.originalUrl} does not exist`);
  res.status(404);
  next(error);
};

module.exports = { errorHandler, notFound };