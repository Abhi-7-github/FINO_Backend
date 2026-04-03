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

  if (!singleValue) {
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

const buildMatch = (query) => {
  const match = {};

  if (query.userId) {
    match.userId = toObjectId(query.userId);
  }

  const startDate = toValidDate(query.startDate, 'startDate');
  const endDate = toValidDate(query.endDate, 'endDate');

  if (startDate || endDate) {
    match.date = {};

    if (startDate) {
      match.date.$gte = startDate;
    }

    if (endDate) {
      match.date.$lte = endDate;
    }
  }

  return match;
};

const getSummary = async (query) => {
  const match = buildMatch(query);

  const [result] = await FinancialRecord.aggregate([
    { $match: match },
    {
      $group: {
        _id: null,
        totalIncome: {
          $sum: {
            $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0],
          },
        },
        totalExpenses: {
          $sum: {
            $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0],
          },
        },
      },
    },
  ]);

  const totalIncome = result?.totalIncome || 0;
  const totalExpenses = result?.totalExpenses || 0;

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
  };
};

const getCategorySummary = async (query) => {
  const match = buildMatch(query);

  return FinancialRecord.aggregate([
    { $match: match },
    {
      $group: {
        _id: '$category',
        totalIncome: {
          $sum: {
            $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0],
          },
        },
        totalExpenses: {
          $sum: {
            $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        category: '$_id',
        totalIncome: 1,
        totalExpenses: 1,
        net: { $subtract: ['$totalIncome', '$totalExpenses'] },
      },
    },
    { $sort: { category: 1 } },
  ]);
};

const getMonthlyTrends = async (query) => {
  const match = buildMatch(query);

  return FinancialRecord.aggregate([
    { $match: match },
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
        },
        totalIncome: {
          $sum: {
            $cond: [{ $eq: ['$type', 'income'] }, '$amount', 0],
          },
        },
        totalExpenses: {
          $sum: {
            $cond: [{ $eq: ['$type', 'expense'] }, '$amount', 0],
          },
        },
      },
    },
    {
      $project: {
        _id: 0,
        year: '$_id.year',
        month: '$_id.month',
        totalIncome: 1,
        totalExpenses: 1,
        net: { $subtract: ['$totalIncome', '$totalExpenses'] },
      },
    },
    { $sort: { year: 1, month: 1 } },
  ]);
};

module.exports = {
  getSummary,
  getCategorySummary,
  getMonthlyTrends,
};
