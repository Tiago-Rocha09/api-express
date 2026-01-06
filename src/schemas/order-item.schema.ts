import { z } from "zod";

export const orderItemSchema = z.object({
  id: z.number().optional(),
  description: z.string({
    required_error: "Descrição do item é obrigatória",
  }),
  unit: z
    .string({
      required_error: "Unidade é obrigatória",
    })
    .min(1, "Unidade não pode estar vazia"),
  productId: z
    .number({
      required_error: "Id do produto é obrigatório",
      invalid_type_error: "Id do produto deve ser um número",
    })
    .positive("Id do produto deve ser um número positivo"),
  unitPrice: z
    .number({
      required_error: "Preço unitário é obrigatório",
      invalid_type_error: "Preço unitário deve ser um número",
    })
    .positive("Preço unitário deve ser um número positivo"),
  quantity: z
    .number({
      required_error: "Quantidade é obrigatória",
      invalid_type_error: "Quantidade deve ser um número",
    })
    .positive("Quantidade deve ser um número positivo"),
  observation: z
    .string({
      invalid_type_error: "Descrição deve ser um texto ou em branco",
    })
    .nullable()
    .optional(),
});
