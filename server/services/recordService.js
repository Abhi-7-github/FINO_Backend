const mongoose = require('mongoose');
const FinancialRecord = require('../models/FinancialRecord');

const getSingleQueryValue = (value) => {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
};

const toObjectId = (value) => {
  const singleValue = getSingleQueryValue(value);

  if (singleValue === undefined || singleValue === null) {
    return undefined;
  }

  if (typeof singleValue === 'string' && singleValue.trim() === '') {
    return undefined;
  }

  if (singleValue instanceof mongoose.Types.ObjectId) {
    return singleValue;
  }

  if (!mongoose.Types.ObjectId.isValid(singleValue)) {
    const error = new Error('Invalid userId');
    error.statusCode = 400;
    throw error;
  }

  return new mongoose.Types.ObjectId(singleValue);
};

const toValidDate = (value, fieldName) => {
  const singleValue = getSingleQueryValue(value);

  if (singleValue === undefined || singleValue === null) {
    return undefined;
  }

  if (typeof singleValue === 'string' && singleValue.trim() === '') {
    return undefined;
  }

  const date = new Date(singleValue);

  if (Number.isNaN(date.getTime())) {
    const error = new Error(`Invalid ${fieldName}`);
    error.statusCode = 400;
    throw error;
  }

  return date;
};

const buildRecordFilters = (query) => {
  const filters = {};

  if (query.type) {
    filters.type = query.type;
  }

  if (query.category) {
    filters.category = query.category;
  }

  if (query.userId) {
    const userId = toObjectId(query.userId);
    if (userId) {
      filters.userId = userId;
    }
  }

  const startDate = toValidDate(query.startDate, 'startDate');
  const endDate = toValidDate(query.endDate, 'endDate');

  if (startDate || endDate) {
    filters.date = {};

    if (startDate) {
      filters.date.$gte = startDate;
    }

    if (endDate) {
      filters.date.$lte = endDate;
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
