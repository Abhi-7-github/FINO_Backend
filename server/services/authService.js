const jwt = require('jsonwebtoken');
const User = require('../models/User');

const loginUser = async (email, password) => {
  const normalizedEmail = String(email || '').toLowerCase().trim();
  const user = await User.findOne({ email: normalizedEmail });

  if (!user) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  if (user.status !== 'active') {
    const error = new Error('User account is inactive');
    error.statusCode = 403;
    throw error;
  }

  const isValidPassword = await user.comparePassword(password);

  if (!isValidPassword) {
    const error = new Error('Invalid email or password');
    error.statusCode = 401;
    throw error;
  }

  const jwtSecret = process.env.JWT_SECRET || 'fino_dev_secret_change_me';
  const token = jwt.sign(
    {
      sub: String(user._id),
      role: user.role,
      email: user.email,
    },
    jwtSecret,
    { expiresIn: '1d' }
  );

  return {
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
    },
  };
};

module.exports = {
  loginUser,
};
