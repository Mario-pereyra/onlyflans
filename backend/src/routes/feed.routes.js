const express = require("express");
const { Op } = require("sequelize");
const { User, CreatorProfile, Post, CreatorAccess } = require("../models");
const validate = require("../middlewares/validate.middleware");
const { authenticate, requireRole } = require("../middlewares/auth.middleware");
const { paginationQuerySchema } = require("../schemas/pagination.schema");
const { asyncHandler } = require("../utils/errors");
const { formatPost } = require("../utils/formatters");
const { getPagination, formatPaginated } = require("../utils/pagination");
const { ROLES } = require("../utils/constants");

const router = express.Router();
router.use(authenticate, requireRole(ROLES.FOLLOWER));

router.get("/", validate(paginationQuerySchema, "query"), asyncHandler(async (req, res) => {
  const { limit, offset, page } = getPagination(req.query);
  const accesses = await CreatorAccess.findAll({ where: { followerId: req.user.id }, attributes: ["creatorId"] });
  const creatorIds = accesses.map((access) => access.creatorId);
  if (creatorIds.length === 0) return res.json(formatPaginated({ rows: [], count: 0, page, limit }));

  const { rows, count } = await Post.findAndCountAll({
    where: { creatorId: { [Op.in]: creatorIds } },
    include: [{ model: User, as: "creator", include: [{ model: CreatorProfile, as: "creatorProfile" }] }],
    order: [["createdAt", "DESC"]],
    limit,
    offset,
    distinct: true
  });
  res.json(formatPaginated({ rows: rows.map(formatPost), count, page, limit }));
}));

module.exports = router;
