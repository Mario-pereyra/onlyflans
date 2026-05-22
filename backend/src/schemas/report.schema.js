const { z } = require("zod");

const dateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
  message: "La fecha debe tener formato YYYY-MM-DD"
});

const incomeReportQuerySchema = z.object({
  startDate: dateSchema,
  endDate: dateSchema
}).refine((data) => new Date(data.startDate) <= new Date(data.endDate), {
  message: "La fecha de inicio no puede ser mayor a la fecha final",
  path: ["startDate"]
});

module.exports = {
  incomeReportQuerySchema
};
