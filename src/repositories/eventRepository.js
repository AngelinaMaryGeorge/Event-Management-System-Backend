// src/repositories/eventRepository.js
const supabase = require('../config/db');

const createEvent = async (eventData) => {
  const { data, error } = await supabase
    .from('events')
    .insert([eventData])
    .select();

  if (error) throw error;
  return data[0];
};

const getAllEvents = async (user) => {
  // Base query
  let query = supabase.from('events').select(`id, title, description, venue, start_date, max_participants, created_by, banner_url, status`);

  // If the viewer is NOT an admin/super admin, only show APPROVED events
  // We check the user role here
  if (!user || !['ADMIN', 'SUPER_ADMIN'].includes(user.role)) {
    query = query.eq('status', 'APPROVED');
  }

  const { data, error } = await query.order('start_date', { ascending: true });
  if (error) throw error;
  return data;
};

const updateEvent = async (id, eventData) => {
  const { data, error } = await supabase
    .from('events')
    .update(eventData)
    .eq('id', id)
    .select();

  if (error) throw error;
  return data[0];
};

const deleteEvent = async (id) => {
  const { error } = await supabase
    .from('events')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
};

const getEventById = async (id) => {
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('id', id)
    .single(); 

  if (error) throw error;
  return data;
};

const getEventParticipants = async (eventId) => {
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

  
module.exports = { createEvent, getAllEvents, updateEvent, deleteEvent, getEventById, getEventParticipants };