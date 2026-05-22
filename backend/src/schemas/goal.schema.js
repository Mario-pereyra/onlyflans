const { z } = require("zod");

const upsertGoalSchema = z.object({
  title: z.string()
    .trim()
    .min(3, "El título debe tener al menos 3 caracteres")
    .max(100, "El título no puede superar los 100 caracteres"),
  description: z.string()
    .trim()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(500, "La descripción no puede superar los 500 caracteres")
});

module.exports = {
  upsertGoalSchema
};
