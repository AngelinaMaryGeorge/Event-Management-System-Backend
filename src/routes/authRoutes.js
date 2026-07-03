// src/routes/authRoutes.js
const express = require('express');
const { register, login, logout } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);

// Protect the logout route so only logged-in users can hit it
router.post('/logout', protect, logout);

module.exports = router;