import { z } from "zod";

export const createQuoteSchema = z.object({
  body: z.object({
    description: z
      .string({
        message: "A descrição da cotação é obrigatória",
      })
      .min(1, "A descrição da cotação é obrigatória"),
    items: z
      .array(z.number(), {
        required_error: "Os itens do pedido são obrigatórios",
      })
      .nonempty("A lista de items não pode estar vazia"),
  }),
});
