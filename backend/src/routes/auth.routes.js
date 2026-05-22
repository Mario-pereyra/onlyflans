const express = require("express");
const bcrypt = require("bcryptjs");
const { Op } = require("sequelize");
const { sequelize, User, CreatorProfile } = require("../models");
const validate = require("../middlewares/validate.middleware");
const { registerSchema, loginSchema } = require("../schemas/auth.schema");
const { asyncHandler, AppError } = require("../utils/errors");
const { signToken } = require("../utils/jwt");
const { formatUser } = require("../utils/formatters");
const { ROLES } = require("../utils/constants");

const router = express.Router();

router.post("/register", validate(registerSchema), asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;
  const normalizedEmail = email.toLowerCase();

  const existingEmail = await User.unscoped().findOne({ where: { email: normalizedEmail } });
  if (existingEmail) throw new AppError("El email ya está registrado", 409);

  if (role === ROLES.CREATOR) {
    const profileTaken = await CreatorProfile.findOne({ where: { publicName: { [Op.iLike]: name } } });
    if (profileTaken) throw new AppError("El nombre público ya está en uso", 409);
  }

  const result = await sequelize.transaction(async (transaction) => {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email: normalizedEmail, passwordHash, role }, { transaction });
    if (role === ROLES.CREATOR) {
      await CreatorProfile.create({ userId: user.id, publicName: name, bio: "" }, { transaction });
    }
    return user;
  });

  const token = signToken(result);
  res.status(201).json({ token, user: formatUser(result) });
}));

router.post("/login", validate(loginSchema), asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.scope("withPassword").findOne({ where: { email: email.toLowerCase() } });
  if (!user) throw new AppError("Credenciales inválidas", 401);

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new AppError("Credenciales inválidas", 401);

  const token = signToken(user);
  res.json({ token, user: formatUser(user) });
}));

router.post("/logout", (_req, res) => {
  res.json({ message: "Sesión cerrada correctamente" });
});

module.exports = router;
