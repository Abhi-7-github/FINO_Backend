const express = require('express');
const recordController = require('../controllers/recordController');
const { authenticateUser, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateUser);

router.post('/records', requireRole(['admin']), recordController.createRecord);
router.get('/records', requireRole(['analyst', 'admin']), recordController.getRecords);
router.patch('/records/:id', requireRole(['admin']), recordController.updateRecord);
router.delete('/records/:id', requireRole(['admin']), recordController.deleteRecord);

module.exports = router;
