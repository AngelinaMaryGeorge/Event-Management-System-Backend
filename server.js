// server.js
require('dotenv').config();
const env = require('./src/config/env'); // Import your new env config

// CRITICAL: Fail fast if secrets are missing
env.check(); 

require('./src/config/db'); 
const app = require('./src/app');

const PORT = env.PORT; // Use the value from your config object

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});