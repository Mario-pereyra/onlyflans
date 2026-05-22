const { z } = require("zod");

const createCommentSchema = z.object({
  content: z.string()
    .trim()
    .min(1, "El comentario no puede estar vacío")
    .max(500, "El comentario no puede superar los 500 caracteres")
});

module.exports = {
  createCommentSchema
};
