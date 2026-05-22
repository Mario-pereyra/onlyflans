const express = require("express");
const { Op } = require("sequelize");
const { User, CreatorProfile, Goal, Post, Favorite, CreatorAccess } = require("../models");
const validate = require("../middlewares/validate.middleware");
const { optionalAuthenticate, authenticate, requireRole } = require("../middlewares/auth.middleware");
const { creatorIdParamSchema } = require("../schemas/params.schema");
const { paginationQuerySchema } = require("../schemas/pagination.schema");
const { asyncHandler, AppError } = require("../utils/errors");
const { formatCreator, formatGoal, formatPost } = require("../utils/formatters");
const { getPagination, formatPaginated } = require("../utils/pagination");
const { ROLES } = require("../utils/constants");

const router = express.Router();

async function getFollowerState(req, creatorId) {
  if (!req.user || req.user.role !== ROLES.FOLLOWER) return { isFavorite: false, hasDonated: false };
  const [favorite, access] = await Promise.all([
    Favorite.findOne({ where: { followerId: req.user.id, creatorId } }),
    CreatorAccess.findOne({ where: { followerId: req.user.id, creatorId } })
  ]);
  return { isFavorite: Boolean(favorite), hasDonated: Boolean(access) };
}

router.get("/", optionalAuthenticate, validate(paginationQuerySchema, "query"), asyncHandler(async (req, res) => {
  const { limit, offset, page } = getPagination(req.query);
  const where = {};
  if (req.query.publicName) {
    where.publicName = { [Op.iLike]: `%${req.query.publicName}%` };
  }

  const { rows, count } = await CreatorProfile.findAndCountAll({
    where,
    include: [{ model: User, as: "user", where: { role: ROLES.CREATOR }, include: [{ model: Goal, as: "goal" }] }],
    order: [["publicName", "ASC"]],
    limit,
    offset,
    distinct: true
  });

  const data = [];
  for (const profile of rows) {
    const state = await getFollowerState(req, profile.userId);
    data.push(formatCreator(profile, { goal: profile.user?.goal, ...state }));
  }

  res.json(formatPaginated({ rows: data, count, page, limit }));
}));

router.get("/:creatorId", optionalAuthenticate, validate(creatorIdParamSchema, "params"), asyncHandler(async (req, res) => {
  const creator = await User.findOne({
    where: { id: req.params.creatorId, role: ROLES.CREATOR },
    include: [{ model: CreatorProfile, as: "creatorProfile" }, { model: Goal, as: "goal" }]
  });
  if (!creator || !creator.creatorProfile) throw new AppError("Creador no encontrado", 404);
  const state = await getFollowerState(req, creator.id);
  res.json(formatCreator(creator.creatorProfile, { goal: creator.goal, ...state }));
}));

router.get("/:creatorId/goal", validate(creatorIdParamSchema, "params"), asyncHandler(async (req, res) => {
  const goal = await Goal.findOne({ where: { creatorId: req.params.creatorId } });
  res.json({ goal: formatGoal(goal) });
}));

router.get("/:creatorId/posts", authenticate, requireRole(ROLES.FOLLOWER), validate(creatorIdParamSchema, "params"), asyncHandler(async (req, res) => {
  const access = await CreatorAccess.findOne({ where: { followerId: req.user.id, creatorId: req.params.creatorId } });
  if (!access) throw new AppError("Debes donar al creador para ver sus publicaciones", 403);

  const posts = await Post.findAll({
    where: { creatorId: req.params.creatorId },
    order: [["createdAt", "DESC"]],
    include: [{ model: User, as: "creator", include: [{ model: CreatorProfile, as: "creatorProfile" }] }]
  });
  res.json({ data: posts.map(formatPost) });
}));

module.exports = router;
