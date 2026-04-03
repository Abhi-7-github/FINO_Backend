const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess } = require('../utils/apiResponse');
const dashboardService = require('../services/dashboardService');

const buildDashboardQuery = (req) => {
  const role = req.user?.role;
  const requestedUserId = req.query?.userId;

  const allowUserOverride = requestedUserId && (role === 'admin' || role === 'analyst');

  return {
    ...req.query,
    userId: allowUserOverride ? requestedUserId : req.user?._id,
  };
};

const getSummary = asyncHandler(async (req, res) => {
  const summary = await dashboardService.getSummary(buildDashboardQuery(req));
  return sendSuccess(res, 200, 'Dashboard summary fetched successfully', summary);
});

const getCategorySummary = asyncHandler(async (req, res) => {
  const summary = await dashboardService.getCategorySummary(buildDashboardQuery(req));
  return sendSuccess(res, 200, 'Category summary fetched successfully', summary);
});

const getMonthlyTrends = asyncHandler(async (req, res) => {
  const trends = await dashboardService.getMonthlyTrends(buildDashboardQuery(req));
  return sendSuccess(res, 200, 'Monthly trends fetched successfully', trends);
});

module.exports = {
  getSummary,
  getCategorySummary,
  getMonthlyTrends,
};
