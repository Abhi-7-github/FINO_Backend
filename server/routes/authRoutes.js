const express = require('express');
const { login, signup } = require('../controllers/authController');
const { authRateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.post('/auth/signup', authRateLimiter, signup);
router.post('/auth/login', authRateLimiter, login);

module.exports = router;
