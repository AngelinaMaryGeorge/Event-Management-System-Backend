// src/repositories/registrationRepository.js
const supabase = require('../config/db');

const createRegistration = async (userId, eventId) => {
  const { data, error } = await supabase
    .from('registrations')
    .insert([{ user_id: userId, event_id: eventId }])
    .select();

  if (error) throw error;
  return data[0];
};

const findRegistration = async (userId, eventId) => {
  const { data, error } = await supabase
    .from('registrations')
    .select('*')
    .eq('user_id', userId)
    .eq('event_id', eventId)
    .maybeSingle(); 

  if (error) throw error;
  return data;
};

const getParticipantsByEventId = async (eventId) => {
  const { data, error } = await supabase
    .from('registrations')
    .select(`
      id,
      status,
      registered_at,
      users ( id, name, email )
    `)
    .eq('event_id', eventId);

  if (error) throw error;
  return data;
};

// NEW: Fetch all events a specific user registered for
const getUserRegistrations = async (userId) => {
  const { data, error } = await supabase
    .from('registrations')
    .select(`
      id,
      status,
      registered_at,
      events ( id, title, venue, start_date )
    `)
    .eq('user_id', userId);

  if (error) throw error;
  return data;
};

// NEW: Delete a registration
const deleteRegistration = async (userId, eventId) => {
  const { error } = await supabase
    .from('registrations')
    .delete()
    .eq('user_id', userId)
    .eq('event_id', eventId);

  if (error) throw error;
  return true;
};

module.exports = { 
  createRegistration, 
  findRegistration, 
  getParticipantsByEventId,
  getUserRegistrations,
  deleteRegistration
};