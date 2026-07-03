const express = require('express');
const { register, getParticipants, getUserRegistrations, cancelRegistration } = require('../controllers/registrationController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware'); 

const router = express.Router();

// Get current user's tickets
router.get('/my-events', protect, getUserRegistrations);

// Register for an event
router.post('/:eventId/register', protect, authorize('USER'), register);

// Cancel a registration
router.delete('/:eventId/cancel', protect, authorize('USER'), cancelRegistration);

// Mark as attended
router.patch('/:id/attendance', protect, authorize('ORGANIZER'), require('../controllers/registrationController').markAttendance);

// Get participants list (Properly protected!)
router.get('/:eventId/participants', protect, authorize('ORGANIZER', 'ADMIN', 'SUPER_ADMIN'), getParticipants);

// Admin route to remove a participant from an event
router.delete('/admin/:id', protect, authorize('ADMIN', 'SUPER_ADMIN'), require('../controllers/registrationController').adminRemoveParticipant);

module.exports = router;