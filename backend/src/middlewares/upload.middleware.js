const multer = require("multer");
const { AppError } = require("../utils/errors");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new AppError("Solo se permiten imágenes", 400));
    }
    cb(null, true);
  }
});

module.exports = upload;
