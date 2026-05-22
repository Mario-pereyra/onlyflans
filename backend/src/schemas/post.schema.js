const { z } = require("zod");

const createPostSchema = z.object({
  text: z.string()
    .trim()
    .min(1, "El texto de la publicación es obligatorio")
    .max(2000, "El texto no puede superar los 2000 caracteres")
});

const updatePostSchema = createPostSchema.partial();

module.exports = {
  createPostSchema,
  updatePostSchema
};
