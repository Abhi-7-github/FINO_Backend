const express = require('express');
const { login } = require('../controllers/authController');
const { authRateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/auth/login', authRateLimiter, login);

module.exports = router;
