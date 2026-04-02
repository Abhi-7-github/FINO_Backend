const jwt = require('jsonwebtoken');
const User = require('../models/User');

const registerUser = async (name, email, password, role, adminSignupSecret) => {
  const normalizedEmail = String(email || '').toLowerCase().trim();
  const normalizedRole = role === undefined || role === null ? undefined : String(role).toLowerCase().trim();

  if (!name || !normalizedEmail || !password) {
    const error = new Error('Name, email and password are required');
    error.statusCode = 400;
    throw error;
  }

  if (normalizedRole) {
    const allowedSignupRoles = ['viewer', 'analyst', 'admin'];
    if (!allowedSignupRoles.includes(normalizedRole)) {
      const error = new Error(`Invalid role. Allowed roles during signup: ${allowedSignupRoles.join(', ')}`);
      error.statusCode = 400;
      throw error;
    }

    if (normalizedRole === 'admin') {
      const configuredSecret = String(process.env.ADMIN_SIGNUP_SECRET || '').trim();
      const providedSecret = String(adminSignupSecret || '').trim();

      if (!configuredSecret) {
        const error = new Error('Admin signup is not enabled');
        error.statusCode = 403;
        throw error;
      }

      if (!providedSecret || providedSecret !== configuredSecret) {
        const error = new Error('Invalid admin signup secret');
        error.statusCode = 403;
        throw error;
      }
    }
  }

  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    const error = new Error('Email already in use');
    error.statusCode = 400;
    throw error;
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
    role: normalizedRole || 'viewer',
    status: 'active',
  });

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
  registerUser,
};
