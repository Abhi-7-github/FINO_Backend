const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendError } = require('../utils/apiResponse');
const userService = require('../services/userService');

const createUser = asyncHandler(async (req, res) => {
  const user = await userService.createUser(req.body);
  const { password, ...safeUser } = user;

  return sendSuccess(res, 201, 'User created successfully', safeUser);
});

const getUsers = asyncHandler(async (req, res) => {
  const users = await userService.getUsers();
  return sendSuccess(res, 200, 'Users fetched successfully', users);
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await userService.updateUser(req.params.id, req.body);

  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  return sendSuccess(res, 200, 'User updated successfully', user);
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await userService.deleteUser(req.params.id);

  if (!user) {
    return sendError(res, 404, 'User not found');
  }

  return sendSuccess(res, 200, 'User deleted successfully');
});

module.exports = {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
};
