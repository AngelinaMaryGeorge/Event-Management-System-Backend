// src/config/db.js
const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase credentials in .env file');
}

// Create the Supabase client with the admin (service_role) key
const supabase = createClient(supabaseUrl, supabaseKey);

console.log('Supabase client initialized with Service Role key!');

module.exports = supabase;