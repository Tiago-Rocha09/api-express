import { z } from "zod";

export const createProjectSchema = z.object({
  body: z.object({
    name: z
      .string({
        required_error: "Nome é obrigatório",
      })
      .min(1, "Um nome válido é obrigatório"),
    description: z
      .string({ message: "A descrição deve ser uma string" })
      .optional(),
    place: z
      .string({
        message: "Local deve ser uma string",
      })
      .optional(),
    active: z.union([z.literal(0), z.literal(1)], {
      required_error: "Ativo deve ser 0 ou 1"
    }),
  }),
});
