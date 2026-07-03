// src/services/registrationService.js
const registrationRepository = require('../repositories/registrationRepository');

const registerUserForEvent = async (userId, eventId) => {
  const existing = await registrationRepository.findRegistration(userId, eventId);
  if (existing) {
    throw new Error('User is already registered for this event');
  }
  return await registrationRepository.createRegistration(userId, eventId);
};

const getEventParticipants = async (eventId) => {
  return await registrationRepository.getParticipantsByEventId(eventId);
};

// NEW: Get user's tickets
const getRegistrationsForUser = async (userId) => {
  return await registrationRepository.getUserRegistrations(userId);
};

// NEW: Cancel registration
const cancelUserRegistration = async (userId, eventId) => {
  const existing = await registrationRepository.findRegistration(userId, eventId);
  if (!existing) {
    throw new Error('Registration not found.');
  }
  return await registrationRepository.deleteRegistration(userId, eventId);
};

module.exports = { 
  registerUserForEvent, 
  getEventParticipants,
  getRegistrationsForUser,
  cancelUserRegistration
};