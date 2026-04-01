const { getHealthStatus } = require('../services/healthService');
const { sendSuccess } = require('../utils/apiResponse');

const getHealth = (req, res) => {
  const health = getHealthStatus();
  return sendSuccess(res, 200, 'Server is running', health);
};

module.exports = {
  getHealth,
};
