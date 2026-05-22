const express = require("express");
const { Op } = require("sequelize");
const { Donation, User, CreatorProfile } = require("../models");
const validate = require("../middlewares/validate.middleware");
const { authenticate, requireRole } = require("../middlewares/auth.middleware");
const { followerDonationHistoryQuerySchema } = require("../schemas/donation-history.schema");
const { paginationQuerySchema } = require("../schemas/pagination.schema");
const { asyncHandler } = require("../utils/errors");
const { formatDonation } = require("../utils/formatters");
const { getPagination } = require("../utils/pagination");
const { buildDateRange } = require("../utils/dateRange");
const { FLAN_PRICE_BS, ROLES } = require("../utils/constants");

const router = express.Router();
router.use(authenticate, requireRole(ROLES.FOLLOWER));

router.get("/donations", validate(followerDonationHistoryQuerySchema, "query"), validate(paginationQuerySchema, "query"), asyncHandler(async (req, res) => {
  const { limit, offset, page } = getPagination(req.query);
  const where = { followerId: req.user.id, ...buildDateRange(req.query.startDate, req.query.endDate) };
  const creatorInclude = {
    model: User,
    as: "creator",
    include: [{ model: CreatorProfile, as: "creatorProfile" }],
    where: { role: ROLES.CREATOR }
  };
  if (req.query.creatorName) {
    creatorInclude.include[0].where = { publicName: { [Op.iLike]: `%${req.query.creatorName}%` } };
  }
  const { rows, count } = await Donation.findAndCountAll({
    where,
    include: [creatorInclude],
    order: [["createdAt", "DESC"]],
    limit,
    offset,
    distinct: true
  });
  const allMatching = await Donation.findAll({ where, include: [creatorInclude] });
  const totalFlans = allMatching.reduce((sum, donation) => sum + donation.flanQuantity, 0);
  res.json({
    data: rows.map(formatDonation),
    meta: {
      total: count,
      page,
      limit,
      totalPages: Math.ceil(count / limit) || 0,
      totalFlans,
      totalBs: totalFlans * FLAN_PRICE_BS,
      donationCount: count
    }
  });
}));

module.exports = router;
