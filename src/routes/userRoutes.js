// backend/src/routes/userRoutes.js
const express = require('express');
const { 
  getUserProfile, 
  updateUserProfile, 
  applyForOrganizer, 
  getAdminUserManagementList, 
  handleRoleManagementAction, 
  adminDeleteUser 
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

const router = express.Router();

// Public Profile Controls
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

// Standard User Promotion Track
router.post('/apply-organizer', protect, authorize('USER'), applyForOrganizer);

// Privileged System Admin Portals (SUPER_ADMIN ONLY)
router.get('/admin/list', protect, authorize('SUPER_ADMIN'), getAdminUserManagementList);
router.post('/admin/manage-role', protect, authorize('SUPER_ADMIN'), handleRoleManagementAction);
router.delete('/admin/user/:id', protect, authorize('SUPER_ADMIN'), adminDeleteUser);

module.exports = router;