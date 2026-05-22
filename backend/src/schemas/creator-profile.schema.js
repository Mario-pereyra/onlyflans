const { z } = require("zod");

const updateCreatorProfileSchema = z.object({
  publicName: z.string()
    .trim()
    .min(2, "El nombre público debe tener al menos 2 caracteres")
    .max(100, "El nombre público no puede superar los 100 caracteres"),
  bio: z.string()
    .trim()
    .max(500, "La biografía no puede superar los 500 caracteres")
    .optional()
    .default("")
});

// Nota: Zod valida formato y longitud.
// La unicidad de publicName se valida contra la base de datos en el servicio/controlador.

module.exports = {
  updateCreatorProfileSchema
};
