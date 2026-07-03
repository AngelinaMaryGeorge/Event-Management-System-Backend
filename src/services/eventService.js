// src/services/eventService.js
const eventRepository = require('../repositories/eventRepository');

const getAllEvents = async () => {
  return await eventRepository.getAllEvents();
};

const createEvent = async (eventData) => {
  return await eventRepository.createEvent(eventData);
};

const updateEvent = async (id, eventData) => {
  return await eventRepository.updateEvent(id, eventData);
};

const deleteEvent = async (id) => {
  return await eventRepository.deleteEvent(id);
};

const getEventById = async (id) => {
  const event = await eventRepository.getEventById(id);
  if (!event) {
    throw new Error('Event not found');
  }
  return event;
};

module.exports = { getAllEvents, createEvent, updateEvent, deleteEvent, getEventById };