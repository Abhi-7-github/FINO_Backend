const express = require('express');
const userController = require('../controllers/userController');
const { authenticateUser, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/users', userController.createUser);

router.use(authenticateUser);
router.use(requireRole(['admin']));

router.get('/users', userController.getUsers);
router.patch('/users/:id', userController.updateUser);
router.delete('/users/:id', userController.deleteUser);

module.exports = router;
