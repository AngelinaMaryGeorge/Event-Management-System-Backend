// backend/src/controllers/eventController.js
const eventService = require('../services/eventService');
const { sendSuccess } = require('../utils/responseHandler');

const getEvents = async (req, res, next) => {
  try {
    const events = await eventService.getAllEvents(req.user); 
    sendSuccess(res, events, 200);
  } catch (error) {
    next(error);
  }
};

const getSingleEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const supabase = require('../config/db');

    // 1. Fetch the core event details
    const event = await eventService.getEventById(id);
    
    // 2. Count exactly how many registrations currently exist for this event
    const { count, error } = await supabase
      .from('registrations')
      .select('*', { count: 'exact', head: true })
      .eq('event_id', id); // Assuming your foreign key is event_id

    if (error) throw error;

    // 3. Attach the count to the event object before sending it to the frontend
    event.current_participants = count || 0;

    sendSuccess(res, event, 200);
  } catch (error) {
    next(error);
  }
};

const createNewEvent = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const eventData = { 
      ...req.body, 
      created_by: userId, 
      status: 'PENDING' 
    };
    
    // UPDATED: Grab the secure Cloudinary URL directly
    if (req.file) {
      eventData.banner_url = req.file.path; 
    }

    const newEvent = await eventService.createEvent(eventData);
    sendSuccess(res, newEvent, 201);
  } catch (error) {
    next(error);
  }
};

const getApprovalQueue = async (req, res, next) => {
  try {
    const supabase = require('../config/db');
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('status', 'PENDING');

    if (error) throw error;
    sendSuccess(res, data, 200);
  } catch (error) {
    next(error);
  }
};

const updateEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;
    const updateData = { ...req.body };

    // UPDATED: Grab the secure Cloudinary URL directly
    if (req.file) {
      updateData.banner_url = req.file.path; 
    }

    const updatedEvent = await eventService.updateEvent(id, updateData, userId);
    sendSuccess(res, updatedEvent, 200);
  } catch (error) {
    next(error);
  }
};

const deleteEvent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    await eventService.deleteEvent(id, userId);
    sendSuccess(res, { message: 'Event deleted successfully' }, 200);
  } catch (error) {
    next(error);
  }
};

const getParticipants = async (req, res, next) => {
  try {
    const { id } = req.params;
    const eventRepository = require('../repositories/eventRepository');
    const participants = await eventRepository.getEventParticipants(id);
    
    sendSuccess(res, participants, 200);
  } catch (error) {
    next(error);
  }
};

const getAllEventsAdmin = async (req, res, next) => {
  try {
    const supabase = require('../config/db');
    const { data, error } = await supabase.from('events').select('*');
    
    if (error) throw error;
    sendSuccess(res, data, 200);
  } catch (error) {
    next(error);
  }
};

const updateEventStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body; 
    const supabase = require('../config/db');

    const { data, error } = await supabase
      .from('events')
      .update({ status })
      .eq('id', id)
      .select();

    if (error) throw error;
    sendSuccess(res, { message: `Event status updated to ${status}`, event: data[0] }, 200);
  } catch (error) {
    next(error);
  }
};

module.exports = { 
  getEvents, 
  getApprovalQueue, 
  getSingleEvent, 
  createNewEvent, 
  updateEvent, 
  deleteEvent, 
  getParticipants, 
  getAllEventsAdmin, 
  updateEventStatus 
};