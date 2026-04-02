const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendError } = require('../utils/apiResponse');
const { loginUser, registerUser } = require('../services/authService');

const signup = asyncHandler(async (req, res) => {
  const { name, email, password, role, adminSignupSecret } = req.body;

  if (!name || !email || !password) {
    return sendError(res, 400, 'Name, email and password are required');
  }

  const data = await registerUser(name, email, password, role, adminSignupSecret);
  const message = 'Signup successful';
  return sendSuccess(res, 201, message, { ...data, message });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return sendError(res, 400, 'Email and password are required');
  }

  const data = await loginUser(email, password);
  const message = 'Login successful';
  return sendSuccess(res, 200, message, { ...data, message });
});

module.exports = {
  login,
  signup,
};
