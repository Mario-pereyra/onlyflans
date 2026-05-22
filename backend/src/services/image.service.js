const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");
const streamifier = require("streamifier");
const cloudinary = require("../config/cloudinary");
const { AppError } = require("../utils/errors");
const { toStaticUrl } = require("../utils/runtime");

function isCloudinaryConfigured() {
  return Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
}

function ensureCloudinaryConfigured() {
  if (!isCloudinaryConfigured()) {
    throw new AppError("Cloudinary no está configurado. Define CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY y CLOUDINARY_API_SECRET, o usa el almacenamiento local de desarrollo.", 500);
  }
}

function safeExtension(file) {
  const fromOriginal = path.extname(file.originalname || "").toLowerCase();
  if (fromOriginal && fromOriginal.length <= 5) return fromOriginal;
  const mime = file.mimetype || "";
  if (mime === "image/png") return ".png";
  if (mime === "image/webp") return ".webp";
  if (mime === "image/gif") return ".gif";
  return ".jpg";
}

async function uploadImageLocally(file, folder) {
  const relativeDir = path.join("uploads", ...folder.split("/").filter(Boolean));
  const absoluteDir = path.join(__dirname, "../../public", relativeDir);
  await fs.mkdir(absoluteDir, { recursive: true });

  const filename = `${crypto.randomUUID()}${safeExtension(file)}`;
  const relativePath = path.join(relativeDir, filename).replace(/\\/g, "/");
  const absolutePath = path.join(__dirname, "../../public", relativePath);
  await fs.writeFile(absolutePath, file.buffer);

  return {
    secureUrl: toStaticUrl(relativePath),
    publicId: `local:${relativePath}`
  };
}

function uploadImageToCloudinary(file, folder) {
  ensureCloudinaryConfigured();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error) return reject(error);
        resolve({ secureUrl: result.secure_url, publicId: result.public_id });
      }
    );
    streamifier.createReadStream(file.buffer).pipe(stream);
  });
}

async function uploadImage(file, folder) {
  if (isCloudinaryConfigured()) {
    return uploadImageToCloudinary(file, folder);
  }
  return uploadImageLocally(file, folder);
}

async function deleteImage(publicId) {
  if (!publicId) return;

  if (publicId.startsWith("local:")) {
    const relativePath = publicId.slice("local:".length);
    const absolutePath = path.join(__dirname, "../../public", relativePath);
    await fs.rm(absolutePath, { force: true });
    return;
  }

  if (!isCloudinaryConfigured()) return;
  await cloudinary.uploader.destroy(publicId);
}

module.exports = { uploadImage, deleteImage, isCloudinaryConfigured };
