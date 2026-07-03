// src/repositories/userRepository.js
const supabase = require('../config/db');

const createUser = async (name, email, hashedPassword) => {
  const { data, error } = await supabase
    .from('users')
    .insert([{ name, email, password: hashedPassword }])
    .select();
  if (error) throw error;
  return data[0];
};

const getUserByEmail = async (email) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .single();
  if (error && error.code !== 'PGRST116') throw error;
  return data;
};

const findById = async (userId) => {
  const { data, error } = await supabase
    .from('users')
    .select('id, name, email, role, created_at, profile_image')
    .eq('id', userId)
    .single();
  if (error) throw error;
  return data;
};

const updateUser = async (userId, updateData) => {
  const { data, error } = await supabase
    .from('users')
    .update(updateData)
    .eq('id', userId)
    .select('id, name, email, role, created_at, profile_image');
  if (error) throw error;
  return data[0];
};

const getAllUsers = async () => {
  const { data, error } = await supabase
    .from('users')
    .select('id, name, email, role, organizer_application_status, created_at')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
};

const updateUserRoleAndStatus = async (userId, role, appStatus) => {
  const { data, error } = await supabase
    .from('users')
    .update({ role, organizer_application_status: appStatus })
    .eq('id', userId)
    .select('id, name, email, role, organizer_application_status');
  if (error) throw error;
  return data[0];
};

const deleteUserById = async (userId) => {
  const { error } = await supabase
    .from('users')
    .delete()
    .eq('id', userId);
  if (error) throw error;
  return true;
};

module.exports = { createUser, getUserByEmail, findById, updateUser, getAllUsers, updateUserRoleAndStatus, deleteUserById };