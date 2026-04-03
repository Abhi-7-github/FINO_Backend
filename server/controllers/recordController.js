const asyncHandler = require('../utils/asyncHandler');
const { sendSuccess, sendError } = require('../utils/apiResponse');
const recordService = require('../services/recordService');

const createRecord = asyncHandler(async (req, res) => {
  const payload = {
    ...req.body,
    userId: req.body.userId || req.user._id,
  };

  const record = await recordService.createRecord(payload);
  return sendSuccess(res, 201, 'Record created successfully', record);
});

const getRecords = asyncHandler(async (req, res) => {
  const role = req.user?.role;
  const requestedUserId = req.query?.userId;
  const allowUserOverride = requestedUserId && (role === 'admin' || role === 'analyst');

  const records = await recordService.getRecords({
    ...req.query,
    userId: allowUserOverride ? requestedUserId : req.user?._id,
  });
  return sendSuccess(res, 200, 'Records fetched successfully', records);
});

const updateRecord = asyncHandler(async (req, res) => {
  const record = await recordService.updateRecord(req.params.id, req.body);

  if (!record) {
    return sendError(res, 404, 'Record not found');
  }

  return sendSuccess(res, 200, 'Record updated successfully', record);
});

const deleteRecord = asyncHandler(async (req, res) => {
  const record = await recordService.deleteRecord(req.params.id);

  if (!record) {
    return sendError(res, 404, 'Record not found');
  }

  return sendSuccess(res, 200, 'Record deleted successfully');
});

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};
