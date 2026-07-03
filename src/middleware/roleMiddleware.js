// src/middleware/roleMiddleware.js

const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    // req.user was attached by our previous authMiddleware!
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: `Access denied. Your role (${req.user?.role || 'Unknown'}) is not authorized to do this.` 
      });
    }
    
    // If they have the right role, let them through
    next();
  };
};

module.exports = { authorize };