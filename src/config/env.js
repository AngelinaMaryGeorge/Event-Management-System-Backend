// src/config/env.js
require('dotenv').config();

const env = {
  PORT: process.env.PORT || 5000,
  DATABASE_URL: process.env.SUPABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET,
  // Throw error if critical secrets are missing
  check: () => {
    if (!process.env.JWT_SECRET) throw new Error('MISSING JWT_SECRET');
  }
};

module.exports = env;