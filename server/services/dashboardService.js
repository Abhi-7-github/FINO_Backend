const FinancialRecord = require('../models/FinancialRecord');

const buildDateFilter = (query) => {
  const match = {};

  if (query.startDate || query.endDate) {
    match.date = {};

    if (query.startDate) {
      match.date.$gte = new Date(query.startDate);
    }

    if (query.endDate) {
      match.date.$lte = new Date(query.endDate);
    }
  }

  return match;
};

const getSummary = async (query) => {
  const match = buildDateFilter(query);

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
  const match = buildDateFilter(query);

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
  const match = buildDateFilter(query);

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
