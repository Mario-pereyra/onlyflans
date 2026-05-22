const express = require("express");
const { User, CreatorProfile, Goal, Favorite, CreatorAccess } = require("../models");
const validate = require("../middlewares/validate.middleware");
const { authenticate, requireRole } = require("../middlewares/auth.middleware");
const { creatorIdParamSchema } = require("../schemas/params.schema");
const { paginationQuerySchema } = require("../schemas/pagination.schema");
const { asyncHandler, AppError } = require("../utils/errors");
const { formatCreator } = require("../utils/formatters");
const { getPagination, formatPaginated } = require("../utils/pagination");
const { ROLES } = require("../utils/constants");

const router = express.Router();
router.use(authenticate, requireRole(ROLES.FOLLOWER));

router.get("/", validate(paginationQuerySchema, "query"), asyncHandler(async (req, res) => {
  const { limit, offset, page } = getPagination(req.query);
  const { rows, count } = await Favorite.findAndCountAll({
    where: { followerId: req.user.id },
    include: [{
      model: User,
      as: "creator",
      include: [{ model: CreatorProfile, as: "creatorProfile" }, { model: Goal, as: "goal" }]
    }],
    order: [["createdAt", "DESC"]],
    limit,
    offset,
    distinct: true
  });

  const data = [];
  for (const favorite of rows) {
    const access = await CreatorAccess.findOne({ where: { followerId: req.user.id, creatorId: favorite.creatorId } });
    data.push(formatCreator(favorite.creator.creatorProfile, { goal: favorite.creator.goal, isFavorite: true, hasDonated: Boolean(access) }));
  }

  res.json(formatPaginated({ rows: data, count, page, limit }));
}));

router.post("/:creatorId", validate(creatorIdParamSchema, "params"), asyncHandler(async (req, res) => {
  const creator = await User.findOne({ where: { id: req.params.creatorId, role: ROLES.CREATOR } });
  if (!creator) throw new AppError("Creador no encontrado", 404);
  await Favorite.findOrCreate({ where: { followerId: req.user.id, creatorId: req.params.creatorId } });
  res.status(201).json({ message: "Creador agregado a favoritos" });
}));

router.delete("/:creatorId", validate(creatorIdParamSchema, "params"), asyncHandler(async (req, res) => {
  await Favorite.destroy({ where: { followerId: req.user.id, creatorId: req.params.creatorId } });
  res.json({ message: "Creador quitado de favoritos" });
}));

module.exports = router;
