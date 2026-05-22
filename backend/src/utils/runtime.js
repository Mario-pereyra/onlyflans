const path = require("path");

function getServerBaseUrl() {
  return (process.env.SERVER_URL || `http://localhost:${process.env.PORT || 4000}`).replace(/\/$/, "");
}

function toPublicUrl(relativePath) {
  return `${getServerBaseUrl()}/${relativePath.replace(/^\/+/, "")}`;
}

function toStaticUrl(relativePathUnderPublic) {
  return toPublicUrl(path.posix.join("static", relativePathUnderPublic).replace(/\\/g, "/"));
}

module.exports = { getServerBaseUrl, toPublicUrl, toStaticUrl };
