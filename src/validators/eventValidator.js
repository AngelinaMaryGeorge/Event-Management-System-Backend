// src/validators/eventValidator.js
const { body, validationResult } = require('express-validator');

const validateEvent = [
  body('title').trim().notEmpty().withMessage('Event title is required'),
  body('venue').trim().notEmpty().withMessage('Venue is required'),
  body('start_date').isISO8601().withMessage('Start date must be a valid date format'),
  body('max_participants').isInt({ min: 1 }).withMessage('Participants must be at least 1'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

module.exports = { validateEvent };