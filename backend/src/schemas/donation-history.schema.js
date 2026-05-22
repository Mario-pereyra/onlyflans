const { z } = require("zod");

const optionalDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
  message: "La fecha debe tener formato YYYY-MM-DD"
}).optional();

const followerDonationHistoryQuerySchema = z.object({
  startDate: optionalDateSchema,
  endDate: optionalDateSchema,
  creatorName: z.string().trim().min(1).max(100).optional()
}).refine((data) => {
  if (!data.startDate || !data.endDate) return true;
  return new Date(data.startDate) <= new Date(data.endDate);
}, {
  message: "La fecha de inicio no puede ser mayor a la fecha final",
  path: ["startDate"]
});

module.exports = {
  followerDonationHistoryQuerySchema
};
