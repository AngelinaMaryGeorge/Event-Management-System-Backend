// src/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  // 1. Check if the Authorization header exists
  const authHeader = req.header('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Not authorized. No token provided.' });
  }

  try {
    // 2. Extract the token (it comes in as "Bearer <token_string>")
    const token = authHeader.split(' ')[1];

    // 3. Verify the token using our secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Attach the decoded user data (userId, role) to the request object
    // This allows the next function to know EXACTLY who made the request
    req.user = decoded;

    // 5. Let the user pass to the actual controller
    next();
  } catch (error) {
    console.error('Token verification failed:', error.message);
    res.status(401).json({ error: 'Not authorized. Token is invalid or expired.' });
  }
};

module.exports = { protect };