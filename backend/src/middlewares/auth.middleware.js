const jwt = require("jsonwebtoken");
const { User } = require("../models");
const { AppError } = require("../utils/errors");

async function authenticate(req, _res, next) {
  try {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");
    if (scheme !== "Bearer" || !token) {
      throw new AppError("Token requerido", 401);
    }
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(payload.id);
    if (!user) throw new AppError("Usuario no encontrado", 401);
    req.user = user;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return next(new AppError("Token inválido o expirado", 401));
    }
    next(error);
  }
}

async function optionalAuthenticate(req, _res, next) {
  try {
    const header = req.headers.authorization || "";
    const [scheme, token] = header.split(" ");
    if (scheme !== "Bearer" || !token) return next();
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findByPk(payload.id);
    if (user) req.user = user;
    next();
  } catch (_error) {
    next();
  }
}

function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user) return next(new AppError("Autenticación requerida", 401));
    if (!roles.includes(req.user.role)) {
      return next(new AppError("No tienes permisos para realizar esta acción", 403));
    }
    next();
  };
}

module.exports = { authenticate, optionalAuthenticate, requireRole };
