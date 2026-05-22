const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();
require("./models");

const authRoutes = require("./routes/auth.routes");
const creatorRoutes = require("./routes/creator.routes");
const publicCreatorsRoutes = require("./routes/public-creators.routes");
const donationRoutes = require("./routes/donation.routes");
const favoritesRoutes = require("./routes/favorites.routes");
const feedRoutes = require("./routes/feed.routes");
const commentRoutes = require("./routes/comment.routes");
const followerRoutes = require("./routes/follower.routes");
const { AppError } = require("./utils/errors");

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true
}));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/static", express.static(path.join(__dirname, "../public")));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "OnlyFlans API" });
});

app.use("/api/auth", authRoutes);
app.use("/api/creator", creatorRoutes);
app.use("/api/creators", publicCreatorsRoutes);
app.use("/api/donations", donationRoutes);
app.use("/api/favorites", favoritesRoutes);
app.use("/api/feed", feedRoutes);
app.use("/api/posts", commentRoutes);
app.use("/api/follower", followerRoutes);

app.use((_req, _res, next) => next(new AppError("Ruta no encontrada", 404)));

app.use((error, _req, res, _next) => {
  if (error.name === "MulterError") {
    return res.status(400).json({ message: error.message });
  }
  const statusCode = error.statusCode || 500;
  const payload = {
    message: error.message || "Error interno del servidor"
  };
  if (error.details) payload.errors = error.details;
  if (process.env.NODE_ENV !== "production" && statusCode >= 500) payload.stack = error.stack;
  res.status(statusCode).json(payload);
});

module.exports = app;
