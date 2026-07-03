// src/controllers/registrationController.js
const registrationService = require('../services/registrationService');
const { sendSuccess } = require('../utils/responseHandler'); // Bring in standardizer

const register = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const { userId } = req.user; 
    const supabase = require('../config/db');

    // 1. Fetch event details to check the capacity and the start date
    const { data: event, error: eventError } = await supabase
      .from('events')
      .select('start_date, max_participants')
      .eq('id', eventId)
      .single();

    if (eventError || !event) {
      return res.status(404).json({ success: false, message: 'Event not found.' });
    }

    // 2. TIME CHECK: Is the event in the past?
    if (new Date(event.start_date) < new Date()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Registration closed. This event has already started or passed.' 
      });
    }

    // 3. CAPACITY CHECK: Is the event full?
    const { count, error: countError } = await supabase
      .from('registrations')
      .select('*', { count: 'exact', head: true })
      .eq('event_id', eventId);

    if (countError) throw countError;

    if (count >= event.max_participants) {
      return res.status(400).json({ 
        success: false, 
        message: 'This event is completely sold out!' 
      });
    }

    // 4. If they pass all checks, allow the registration!
    const registration = await registrationService.registerUserForEvent(userId, eventId);
    
    sendSuccess(res, { message: 'Successfully registered!', registration }, 201);
  } catch (error) {
    next(error);
  }
};

const getParticipants = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const participants = await registrationService.getEventParticipants(eventId);
    
    sendSuccess(res, participants, 200);
  } catch (error) {
    next(error);
  }
};

// Get current user's registered events
const getUserRegistrations = async (req, res, next) => {
  try {
    const { userId } = req.user;
    const registrations = await registrationService.getRegistrationsForUser(userId);
    
    sendSuccess(res, registrations, 200);
  } catch (error) {
    next(error);
  }
};

// Cancel registration
const cancelRegistration = async (req, res, next) => {
  try {
    const { eventId } = req.params;
    const { userId } = req.user;
    
    await registrationService.cancelUserRegistration(userId, eventId);
    
    sendSuccess(res, { message: 'Registration cancelled successfully' }, 200);
  } catch (error) {
    next(error);
  }
};

const markAttendance = async (req, res, next) => {
  try {
    const { id } = req.params; // This is the registration ID
    const supabase = require('../config/db');
    
    const { data, error } = await supabase
      .from('registrations')
      .update({ status: 'Attended' })
      .eq('id', id)
      .select();

    if (error) throw error;
    
    sendSuccess(res, data[0], 200);
  } catch (error) {
    next(error);
  }
};

// Admin removes a participant directly by their registration ID
const adminRemoveParticipant = async (req, res, next) => {
  try {
    const { id } = req.params; // The registration ID
    const supabase = require('../config/db');

    const { error } = await supabase
      .from('registrations')
      .delete()
      .eq('id', id);

    if (error) throw error;
    
    sendSuccess(res, { message: 'Participant removed by admin' }, 200);
  } catch (error) {
    next(error);
  }
};

module.exports = { 
  register, 
  getParticipants, 
  getUserRegistrations, 
  cancelRegistration,
  markAttendance,
  adminRemoveParticipant
};