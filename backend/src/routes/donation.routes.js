const express = require("express");
const { sequelize, User, Donation, CreatorAccess, Favorite } = require("../models");
const validate = require("../middlewares/validate.middleware");
const { authenticate, requireRole } = require("../middlewares/auth.middleware");
const { createDonationSchema } = require("../schemas/donation.schema");
const { asyncHandler, AppError } = require("../utils/errors");
const { formatDonation } = require("../utils/formatters");
const { ROLES } = require("../utils/constants");

const router = express.Router();

router.post("/", authenticate, requireRole(ROLES.FOLLOWER), validate(createDonationSchema), asyncHandler(async (req, res) => {
  const { creatorId, flanQuantity } = req.body;
  const creator = await User.findOne({ where: { id: creatorId, role: ROLES.CREATOR } });
  if (!creator) throw new AppError("Creador no encontrado", 404);
  if (creator.id === req.user.id) throw new AppError("No puedes donarte a ti mismo", 400);

  const donation = await sequelize.transaction(async (transaction) => {
    const createdDonation = await Donation.create({ followerId: req.user.id, creatorId, flanQuantity }, { transaction });
    await CreatorAccess.findOrCreate({ where: { followerId: req.user.id, creatorId }, defaults: { followerId: req.user.id, creatorId }, transaction });
    await Favorite.findOrCreate({ where: { followerId: req.user.id, creatorId }, defaults: { followerId: req.user.id, creatorId }, transaction });
    return createdDonation;
  });

  res.status(201).json({
    message: "Donación registrada. Acceso al creador desbloqueado.",
    donation: formatDonation(donation, { creatorName: creator.name })
  });
}));

module.exports = router;
