function getPagination({ page = 1, limit = 10 }) {
  const safePage = Math.max(Number(page) || 1, 1);
  const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 50);
  return {
    limit: safeLimit,
    offset: (safePage - 1) * safeLimit,
    page: safePage
  };
}

function formatPaginated({ rows, count, page, limit }) {
  return {
    data: rows,
    meta: {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit) || 0
    }
  };
}

module.exports = { getPagination, formatPaginated };
