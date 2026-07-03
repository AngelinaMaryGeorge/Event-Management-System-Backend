// src/utils/responseHandler.js

/**
 * Standardizes successful API responses.
 * @param {Object} res - Express response object
 * @param {Object|Array} data - The payload to send
 * @param {number} [statusCode=200] - HTTP status code
 */
const sendSuccess = (res, data, statusCode = 200) => {
  res.status(statusCode).json({
    success: true,
    data: data,
    timestamp: new Date().toISOString()
  });
};

module.exports = { sendSuccess };