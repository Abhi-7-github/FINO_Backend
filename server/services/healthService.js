const getHealthStatus = () => {
  return {
    status: 'ok',
    service: 'FINO backend',
    timestamp: new Date().toISOString(),
  };
};

module.exports = {
  getHealthStatus,
};
