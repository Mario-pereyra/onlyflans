const { z } = require("zod");

const creatorIdParamSchema = z.object({
  creatorId: z.string().uuid("creatorId debe ser un UUID válido")
});

const postIdParamSchema = z.object({
  postId: z.string().uuid("postId debe ser un UUID válido")
});

const goalIdParamSchema = z.object({
  goalId: z.string().uuid("goalId debe ser un UUID válido")
});

const commentIdParamSchema = z.object({
  commentId: z.string().uuid("commentId debe ser un UUID válido")
});

module.exports = {
  creatorIdParamSchema,
  postIdParamSchema,
  goalIdParamSchema,
  commentIdParamSchema
};
