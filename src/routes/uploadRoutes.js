// src/routes/uploadRoutes.js
const express = require('express');
const { uploadImage, deleteImage } = require('../controllers/uploadController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware'); 

const router = express.Router();

router.post('/', protect, authorize('ORGANIZER', 'ADMIN', 'SUPER_ADMIN'), upload.single('banner'), uploadImage);

// CHANGED: Now expects two parameters separated by a slash
router.delete('/:folder/:filename', protect, authorize('ORGANIZER', 'ADMIN', 'SUPER_ADMIN'), deleteImage);

module.exports = router;