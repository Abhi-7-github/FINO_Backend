const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const dashboardService = require('../services/dashboardService');

const getSummary = asyncHandler(async (req, res) => {
  const summary = await dashboardService.getSummary(req.query);
  return sendSuccess(res, 200, 'Dashboard summary fetched successfully', summary);
});

const getCategorySummary = asyncHandler(async (req, res) => {
  const summary = await dashboardService.getCategorySummary(req.query);
  return sendSuccess(res, 200, 'Category summary fetched successfully', summary);
});

const getMonthlyTrends = asyncHandler(async (req, res) => {
  const trends = await dashboardService.getMonthlyTrends(req.query);
  return sendSuccess(res, 200, 'Monthly trends fetched successfully', trends);
});

module.exports = {
  getSummary,
  getCategorySummary,
  getMonthlyTrends,
};
