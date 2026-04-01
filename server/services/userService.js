const User = require('../models/User');

const createUser = async (payload) => {
  const user = await User.create(payload);
  return user.toObject();
};

const getUsers = async () => {
  return User.find().select('-password').sort({ createdAt: -1 });
};

const updateUser = async (id, payload) => {
  const allowedUpdates = ['role', 'status'];
  const updateData = {};

  allowedUpdates.forEach((field) => {
    if (payload[field] !== undefined) {
      updateData[field] = payload[field];
    }
  });

  if (Object.keys(updateData).length === 0) {
    const error = new Error('No valid fields provided for update');
    error.statusCode = 400;
    throw error;
  }

  const user = await User.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  }).select('-password');

  return user;
};

const deleteUser = async (id) => {
  return User.findByIdAndDelete(id);
};

module.exports = {
  createUser,
  getUsers,
  updateUser,
  deleteUser,
};
