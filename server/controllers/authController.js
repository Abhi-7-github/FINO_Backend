const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendError } = require('../utils/apiResponse');
const { loginUser } = require('../services/authService');

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return sendError(res, 400, 'Email and password are required');
  }

  const data = await loginUser(email, password);
  return sendSuccess(res, 200, 'Login successful', data);
});

module.exports = {
  login,
};
