const { z } = require("zod");

const creatorSearchQuerySchema = z.object({
  publicName: z.string().trim().min(1, "Debe ingresar un nombre público para buscar").max(100)
});

module.exports = {
  creatorSearchQuerySchema
};
