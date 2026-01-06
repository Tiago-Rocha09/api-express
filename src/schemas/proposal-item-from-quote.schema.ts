import { z } from "zod";

export const proposalItemFromQuoteSchema = z.object({
  orderId: z
    .string({
      required_error: "O número do pedido é obrigatório",
    })
    .transform((val) => parseInt(val, 10)),
  orderItemId: z
    .string({ message: "Id do item é obrigatório" })
    .transform((val) => parseInt(val, 10))
    .refine((val) => !isNaN(val) && val > 0, {
      message: "Id do item do pedido deve ser um número positivo",
    }),
  unitPrice: z
    .string({ message: "Preço unitário é obrigatório" })
    .transform((val) => parseFloat(val))
    .refine((val) => !isNaN(val) && val > 0, {
      message: "Preço unitário deve ser um número positivo",
    }),
  quantity: z
    .string({ message: "Quantidade é obrigatória" })
    .transform((val) => parseInt(val, 10))
    .refine((val) => !isNaN(val) && val > 0, {
      message: "Quantidade deve ser um número positivo",
    }),
  observation: z
    .string({
      invalid_type_error: "Observação deve ser um texto",
    })
    .optional(),
});
