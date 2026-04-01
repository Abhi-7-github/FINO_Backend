const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { authenticateUser, requireRole } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authenticateUser);
router.use(requireRole(['viewer', 'analyst', 'admin']));

router.get('/dashboard/summary', dashboardController.getSummary);
router.get('/dashboard/category-summary', dashboardController.getCategorySummary);
router.get('/dashboard/monthly-trends', dashboardController.getMonthlyTrends);

module.exports = router;
