// backend/src/controllers/userController.js
const userRepository = require('../repositories/userRepository');
const { sendSuccess } = require('../utils/responseHandler');

const getUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const user = await userRepository.findById(userId);
    sendSuccess(res, { profile: user }, 200);
  } catch (error) {
    next(error);
  }
};

const updateUserProfile = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const updatedUser = await userRepository.updateUser(userId, req.body);
    sendSuccess(res, { profile: updatedUser }, 200);
  } catch (error) {
    next(error);
  }
};

// USER ACTION: Submit request to become an organizer
const applyForOrganizer = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    
    // Safety check: Don't let organizers re-apply
    const currentUser = await userRepository.findById(userId);
    if (currentUser.role !== 'USER') {
      return res.status(400).json({ message: 'Only standard accounts can apply to be organizers.' });
    }

    const updatedUser = await userRepository.updateUser(userId, { 
      organizer_application_status: 'APPLIED' 
    });
    
    sendSuccess(res, { message: 'Application submitted successfully!', user: updatedUser }, 200);
  } catch (error) {
    next(error);
  }
};

// SUPER ADMIN ACTION: Fetch all system users
const getAdminUserManagementList = async (req, res, next) => {
  try {
    const users = await userRepository.getAllUsers();
    sendSuccess(res, users, 200);
  } catch (error) {
    next(error);
  }
};

// SUPER ADMIN ACTION: Approve, Demote, Promote system actors
const handleRoleManagementAction = async (req, res, next) => {
  try {
    const { targetUserId, actionType } = req.body; // actionType: 'APPROVE', 'DEMOTE', 'REJECT'
    let targetRole = 'USER';
    let targetStatus = 'NONE';

    if (actionType === 'APPROVE') {
      targetRole = 'ORGANIZER';
      targetStatus = 'NONE'; // Reset status since approval is complete
    } else if (actionType === 'REJECT') {
      targetRole = 'USER';
      targetStatus = 'REJECTED';
    } else if (actionType === 'DEMOTE') {
      targetRole = 'USER';
      targetStatus = 'NONE';
    }

    const updatedActor = await userRepository.updateUserRoleAndStatus(targetUserId, targetRole, targetStatus);
    sendSuccess(res, { message: `Account adjusted via ${actionType}`, user: updatedActor }, 200);
  } catch (error) {
    next(error);
  }
};

// SUPER ADMIN ACTION: Terminate an account
const adminDeleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Prevent accidental self-deletion
    if (id === req.user.userId) {
      return res.status(400).json({ message: 'Self-destruction safety triggered. You cannot delete yourself.' });
    }

    await userRepository.deleteUserById(id);
    sendSuccess(res, { message: 'Account permanently scrubbed from system records.' }, 200);
  } catch (error) {
    next(error);
  }
};

module.exports = { 
  getUserProfile, 
  updateUserProfile, 
  applyForOrganizer, 
  getAdminUserManagementList, 
  handleRoleManagementAction, 
  adminDeleteUser 
};