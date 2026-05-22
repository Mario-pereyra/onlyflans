const { Op } = require("sequelize");

function buildDateRange(startDate, endDate) {
  const where = {};
  if (startDate || endDate) {
    where.createdAt = {};
    if (startDate) where.createdAt[Op.gte] = new Date(`${startDate}T00:00:00.000Z`);
    if (endDate) where.createdAt[Op.lte] = new Date(`${endDate}T23:59:59.999Z`);
  }
  return where;
}

module.exports = { buildDateRange };
