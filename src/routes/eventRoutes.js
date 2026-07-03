// src/routes/eventRoutes.js
const express = require('express');
const { getApprovalQueue, getEvents, getSingleEvent, createNewEvent, updateEvent, deleteEvent, getParticipants, getAllEventsAdmin, updateEventStatus } = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { validateEvent } = require('../validators/eventValidator');

const router = express.Router();

router.get('/', getEvents);
router.get('/:id', getSingleEvent);
router.post('/', protect, authorize('ORGANIZER', 'ADMIN', 'SUPER_ADMIN'), upload.single('banner'), validateEvent, createNewEvent);
router.put('/:id', protect, authorize('ORGANIZER', 'ADMIN', 'SUPER_ADMIN'), upload.single('banner'), validateEvent, updateEvent);
router.delete('/:id', protect, authorize( 'ADMIN', 'SUPER_ADMIN'), deleteEvent);
// 1. Only SUPER_ADMIN can see the pending queue to approve/reject
router.get('/admin/queue', protect, authorize('SUPER_ADMIN'), getApprovalQueue);

// 2. Both ADMIN and SUPER_ADMIN can see all events (to manage them)
router.get('/admin/all', protect, authorize('ADMIN', 'SUPER_ADMIN'), getAllEventsAdmin);
// Locked down strictly to the ORGANIZER role
// Allow Organizers and Admins to view the participant list
router.get('/:id/participants', protect, authorize('ORGANIZER', 'ADMIN', 'SUPER_ADMIN'), getParticipants);

router.patch('/:id/status', protect, authorize('SUPER_ADMIN'), updateEventStatus);
module.exports = router;