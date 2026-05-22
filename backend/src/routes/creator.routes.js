const express = require("express");
const { Op } = require("sequelize");
const { sequelize, User, CreatorProfile, Goal, Post, Comment, Donation } = require("../models");
const validate = require("../middlewares/validate.middleware");
const { authenticate, requireRole } = require("../middlewares/auth.middleware");
const upload = require("../middlewares/upload.middleware");
const { updateCreatorProfileSchema } = require("../schemas/creator-profile.schema");
const { upsertGoalSchema } = require("../schemas/goal.schema");
const { createPostSchema, updatePostSchema } = require("../schemas/post.schema");
const { postIdParamSchema } = require("../schemas/params.schema");
const { incomeReportQuerySchema } = require("../schemas/report.schema");
const { asyncHandler, AppError } = require("../utils/errors");
const { uploadImage, deleteImage } = require("../services/image.service");
const { formatCreator, formatGoal, formatPost, formatDonation } = require("../utils/formatters");
const { FLAN_PRICE_BS, ROLES } = require("../utils/constants");
const { buildDateRange } = require("../utils/dateRange");

const router = express.Router();
router.use(authenticate, requireRole(ROLES.CREATOR));

async function getOwnProfile(userId) {
  const profile = await CreatorProfile.findOne({ where: { userId } });
  if (!profile) throw new AppError("Perfil de creador no encontrado", 404);
  return profile;
}

router.get("/profile", asyncHandler(async (req, res) => {
  const profile = await CreatorProfile.findOne({
    where: { userId: req.user.id },
    include: [{ model: User, as: "user", include: [{ model: Goal, as: "goal" }] }]
  });
  res.json(formatCreator(profile, { goal: profile?.user?.goal }));
}));

router.put("/profile", validate(updateCreatorProfileSchema), asyncHandler(async (req, res) => {
  const profile = await getOwnProfile(req.user.id);
  const duplicate = await CreatorProfile.findOne({
    where: {
      publicName: { [Op.iLike]: req.body.publicName },
      userId: { [Op.ne]: req.user.id }
    }
  });
  if (duplicate) throw new AppError("El nombre público ya está en uso", 409);

  await profile.update({ publicName: req.body.publicName, bio: req.body.bio || "" });
  res.json(formatCreator(profile));
}));

router.post("/profile/photo", upload.single("image"), asyncHandler(async (req, res) => {
  if (!req.file) throw new AppError("Debe enviar una imagen en el campo image", 400);
  const profile = await getOwnProfile(req.user.id);
  const uploaded = await uploadImage(req.file, "onlyflans/profiles");
  await deleteImage(profile.profileImagePublicId);
  await profile.update({ profileImageUrl: uploaded.secureUrl, profileImagePublicId: uploaded.publicId });
  res.json(formatCreator(profile));
}));

router.post("/profile/banner", upload.single("image"), asyncHandler(async (req, res) => {
  if (!req.file) throw new AppError("Debe enviar una imagen en el campo image", 400);
  const profile = await getOwnProfile(req.user.id);
  const uploaded = await uploadImage(req.file, "onlyflans/banners");
  await deleteImage(profile.bannerImagePublicId);
  await profile.update({ bannerImageUrl: uploaded.secureUrl, bannerImagePublicId: uploaded.publicId });
  res.json(formatCreator(profile));
}));

router.get("/goal", asyncHandler(async (req, res) => {
  const goal = await Goal.findOne({ where: { creatorId: req.user.id } });
  res.json({ goal: formatGoal(goal) });
}));

router.put("/goal", validate(upsertGoalSchema), asyncHandler(async (req, res) => {
  const [goal] = await Goal.upsert({ creatorId: req.user.id, ...req.body }, { returning: true });
  res.json({ goal: formatGoal(goal) });
}));

router.delete("/goal", asyncHandler(async (req, res) => {
  await Goal.destroy({ where: { creatorId: req.user.id } });
  res.json({ message: "Meta eliminada correctamente" });
}));

router.post("/posts", upload.single("image"), validate(createPostSchema), asyncHandler(async (req, res) => {
  let image = null;
  if (req.file) image = await uploadImage(req.file, "onlyflans/posts");
  const post = await Post.create({
    creatorId: req.user.id,
    text: req.body.text,
    imageUrl: image?.secureUrl || null,
    imagePublicId: image?.publicId || null
  });
  res.status(201).json(formatPost(post));
}));

router.get("/posts", asyncHandler(async (req, res) => {
  const posts = await Post.findAll({ where: { creatorId: req.user.id }, order: [["createdAt", "DESC"]] });
  res.json({ data: posts.map((post) => formatPost(post)) });
}));

router.put("/posts/:postId", validate(postIdParamSchema, "params"), upload.single("image"), validate(updatePostSchema), asyncHandler(async (req, res) => {
  const post = await Post.findOne({ where: { id: req.params.postId, creatorId: req.user.id } });
  if (!post) throw new AppError("Publicación no encontrada", 404);
  const data = {};
  if (typeof req.body.text === "string") data.text = req.body.text;
  if (req.file) {
    const uploaded = await uploadImage(req.file, "onlyflans/posts");
    await deleteImage(post.imagePublicId);
    data.imageUrl = uploaded.secureUrl;
    data.imagePublicId = uploaded.publicId;
  }
  await post.update(data);
  res.json(formatPost(post));
}));

router.delete("/posts/:postId", validate(postIdParamSchema, "params"), asyncHandler(async (req, res) => {
  const post = await Post.findOne({ where: { id: req.params.postId, creatorId: req.user.id } });
  if (!post) throw new AppError("Publicación no encontrada", 404);
  await deleteImage(post.imagePublicId);
  await post.destroy();
  res.json({ message: "Publicación eliminada correctamente" });
}));

router.get("/comments", asyncHandler(async (req, res) => {
  const comments = await Comment.findAll({
    where: { creatorId: req.user.id },
    order: [["createdAt", "DESC"]],
    include: [
      { model: User, as: "follower", attributes: ["id", "name"] },
      { model: Post, as: "post", attributes: ["id", "text"] }
    ]
  });
  res.json({
    data: comments.map((comment) => ({
      commentId: comment.id,
      postId: comment.postId,
      postText: comment.post?.text,
      followerId: comment.followerId,
      followerName: comment.follower?.name,
      content: comment.content,
      createdAt: comment.createdAt
    }))
  });
}));

router.get("/dashboard", asyncHandler(async (req, res) => {
  const profile = await CreatorProfile.findOne({ where: { userId: req.user.id } });
  const goal = await Goal.findOne({ where: { creatorId: req.user.id } });
  const posts = await Post.findAll({
    where: { creatorId: req.user.id },
    order: [["createdAt", "DESC"]],
    include: [{
      model: Comment,
      as: "comments",
      include: [{ model: User, as: "follower", attributes: ["id", "name"] }],
      separate: true,
      order: [["createdAt", "DESC"]]
    }]
  });
  res.json({
    profile: formatCreator(profile, { goal }),
    posts: posts.map((post) => formatPost(post, {
      comments: post.comments.map((comment) => ({
        commentId: comment.id,
        followerId: comment.followerId,
        followerName: comment.follower?.name,
        content: comment.content,
        createdAt: comment.createdAt
      }))
    }))
  });
}));

router.get("/income-report", validate(incomeReportQuerySchema, "query"), asyncHandler(async (req, res) => {
  const where = { creatorId: req.user.id, ...buildDateRange(req.query.startDate, req.query.endDate) };
  const donations = await Donation.findAll({
    where,
    include: [{ model: User, as: "follower", attributes: ["id", "name"] }],
    order: [["createdAt", "DESC"]]
  });
  const totalFlans = donations.reduce((sum, donation) => sum + donation.flanQuantity, 0);
  res.json({
    startDate: req.query.startDate,
    endDate: req.query.endDate,
    totalFlans,
    totalBs: totalFlans * FLAN_PRICE_BS,
    donationCount: donations.length,
    data: donations.map(formatDonation)
  });
}));

module.exports = router;
