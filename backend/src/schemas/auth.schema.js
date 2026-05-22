const { z } = require("zod");

const registerSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100, "El nombre no puede superar los 100 caracteres"),
  email: z.string()
    .trim()
    .email("Debe ingresar un email válido")
    .max(150, "El email no puede superar los 150 caracteres"),
  password: z.string()
    .min(8, "La contraseña debe tener al menos 8 caracteres")
    .max(100, "La contraseña no puede superar los 100 caracteres"),
  role: z.enum(["CREATOR", "FOLLOWER"], {
    message: "El rol debe ser CREATOR o FOLLOWER"
  })
});

const loginSchema = z.object({
  email: z.string()
    .trim()
    .email("Debe ingresar un email válido")
    .max(150, "El email no puede superar los 150 caracteres"),
  password: z.string().min(1, "La contraseña es obligatoria")
});

module.exports = {
  registerSchema,
  loginSchema
};
