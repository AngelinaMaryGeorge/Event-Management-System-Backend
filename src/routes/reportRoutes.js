const express = require('express');
const { getSystemReports } = require('../controllers/reportController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

// Only ADMIN and SUPER_ADMIN can view system reports
router.get('/', protect, authorize('ADMIN', 'SUPER_ADMIN'), getSystemReports);

module.exports = router;