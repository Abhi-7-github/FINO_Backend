const FinancialRecord = require('../models/FinancialRecord');

const buildRecordFilters = (query) => {
  const filters = {};

  if (query.type) {
    filters.type = query.type;
  }

  if (query.category) {
    filters.category = query.category;
  }

  if (query.userId) {
    filters.userId = query.userId;
  }

  if (query.startDate || query.endDate) {
    filters.date = {};

    if (query.startDate) {
      filters.date.$gte = new Date(query.startDate);
    }

    if (query.endDate) {
      filters.date.$lte = new Date(query.endDate);
    }
  }

  return filters;
};

const createRecord = async (payload) => {
  return FinancialRecord.create(payload);
};

const getRecords = async (query) => {
  const filters = buildRecordFilters(query);

  return FinancialRecord.find(filters)
    .populate('userId', 'name email role status')
    .sort({ date: -1, createdAt: -1 });
};

const updateRecord = async (id, payload) => {
  const allowedUpdates = ['amount', 'type', 'category', 'date', 'notes'];
  const updateData = {};

  allowedUpdates.forEach((field) => {
    if (payload[field] !== undefined) {
      updateData[field] = payload[field];
    }
  });

  if (Object.keys(updateData).length === 0) {
    const error = new Error('No valid fields provided for update');
    error.statusCode = 400;
    throw error;
  }

  return FinancialRecord.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });
};

const deleteRecord = async (id) => {
  return FinancialRecord.findByIdAndDelete(id);
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};
