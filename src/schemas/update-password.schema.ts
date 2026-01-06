import { z } from "zod";

export const updatePasswordSchema = z.object({
  body: z.object({
    password: z
      .string({
        required_error: "Senha é obrigatório",
      })
      .min(4, "A senha deve conter no mínimo 4 caracteres"),
  }),
});
