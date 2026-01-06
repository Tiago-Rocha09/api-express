import { z } from "zod";

export const createProductSchema = z.object({
  body: z.object({
    description: z
      .string({ message: "A descrição deve ser um texto" })
      .min(1, "A descrição não pode estar vazia"),
    price: z
      .number({
        required_error: "Preço é obrigatório",
        invalid_type_error: "Preço deve ser um número",
      })
      .positive("Preço deve ser um número positivo"),
    unit: z
      .string({
        required_error: "Unidade é obrigatória",
      })
      .min(1, "Unidade não pode estar vazia"),
    active: z.union([z.literal(0), z.literal(1)], {
      required_error: "Ativo deve ser 0 ou 1",
    }),
  }),
});
