import { z } from "zod";

export const updateOrderStatusSchema = z.object({
  body: z.object({
    statusId: z
      .number({
        required_error: "Status é obrigatório",
        invalid_type_error: "o Id do status deve ser um número",
      })
      .int("O status informado é inválido"),
    observation: z
      .string({
        message: "A observação deve ser um texto",
      })
      .optional(),
  }),
});
