// src/controllers/authController.js
const authService = require('../services/authService');
const { sendSuccess } = require('../utils/responseHandler');

const register = async (req, res, next) => {
  try {
    // 1. Unpack the exact fields we need from the request body
    const { name, email, password, role } = req.body;
    
    // 2. Pass them as individual arguments to match the service signature
    const user = await authService.registerUser(name, email, password, role);
    
    sendSuccess(res, { user }, 201);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await authService.loginUser(email, password);
    sendSuccess(res, { user, token }, 200);
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    sendSuccess(res, { message: 'Logged out successfully. Please clear the local token.' }, 200);
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, logout };