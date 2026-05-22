const express = require("express");
const { Post, CreatorAccess, Comment } = require("../models");
const validate = require("../middlewares/validate.middleware");
const { authenticate, requireRole } = require("../middlewares/auth.middleware");
const { createCommentSchema } = require("../schemas/comment.schema");
const { postIdParamSchema } = require("../schemas/params.schema");
const { asyncHandler, AppError } = require("../utils/errors");
const { ROLES } = require("../utils/constants");

const router = express.Router();

router.post("/:postId/comments", authenticate, requireRole(ROLES.FOLLOWER), validate(postIdParamSchema, "params"), validate(createCommentSchema), asyncHandler(async (req, res) => {
  const post = await Post.findByPk(req.params.postId);
  if (!post) throw new AppError("Publicación no encontrada", 404);
  const access = await CreatorAccess.findOne({ where: { followerId: req.user.id, creatorId: post.creatorId } });
  if (!access) throw new AppError("Debes donar al creador para comentar sus publicaciones", 403);
  const comment = await Comment.create({
    postId: post.id,
    followerId: req.user.id,
    creatorId: post.creatorId,
    content: req.body.content
  });
  res.status(201).json({
    commentId: comment.id,
    postId: comment.postId,
    content: comment.content,
    createdAt: comment.createdAt
  });
}));

module.exports = router;
