const { z } = require("zod");

const createDonationSchema = z.object({
  creatorId: z.string().uuid("creatorId debe ser un UUID válido"),
  flanQuantity: z.coerce
    .number()
    .int("La cantidad de flanes debe ser un entero")
    .min(1, "Debe donar al menos 1 flan")
});

module.exports = {
  createDonationSchema
};
