// src/services/userService.js
const userRepository = require('../repositories/userRepository');

const getUserProfileById = async (userId) => {
  return await userRepository.findById(userId);
};

const updateUserProfile = async (userId, updateData) => {
  // Logic: You can add validation here to ensure users don't change their own roles
  const allowedUpdates = ['name', 'profile_image'];
  const filteredData = {};
  
  Object.keys(updateData).forEach(key => {
    if (allowedUpdates.includes(key)) filteredData[key] = updateData[key];
  });

  return await userRepository.updateUser(userId, filteredData);
};

module.exports = { getUserProfileById, updateUserProfile };